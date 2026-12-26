import { expect, test } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { preview, type PreviewServer } from 'vite';
import type manifestType from '../orbital-station-puzzle.json';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('orbital-station-puzzle.json', root), 'utf8')) as typeof manifestType;
const layers = manifest.pieces
  .filter((piece) => existsSync(new URL(piece.path, root)))
  .sort((left, right) => left.layer - right.layer);

let server: PreviewServer;
let baseURL: string;

test.beforeAll(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
  const address = server.httpServer.address();
  if (!address || typeof address === 'string') throw new Error('Station preview has no TCP address');
  baseURL = `http://127.0.0.1:${address.port}`;
});

test.afterAll(async () => {
  if (server) {
    server.httpServer.closeAllConnections();
    await new Promise<void>((resolve, reject) => {
      server.httpServer.close((error) => error ? reject(error) : resolve());
    });
  }
});

test('serves the available station as an accessible and contained scene', async ({ page, request }, testInfo) => {
  const errors: string[] = [];
  const isBrowserFavicon = (url: string) => URL.canParse(url) && new URL(url).pathname === '/favicon.ico';
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && !isBrowserFavicon(message.location().url)) errors.push(message.text());
  });
  page.on('requestfailed', (failed) => {
    if (!isBrowserFavicon(failed.url())) errors.push(failed.url());
  });
  page.on('response', (response) => {
    if (!response.ok() && !isBrowserFavicon(response.url())) errors.push(`${response.status()} ${response.url()}`);
  });

  const response = await page.goto(baseURL, { waitUntil: 'networkidle' });
  expect(response?.ok()).toBe(true);
  const scene = page.getByRole('img', { name: manifest.name });
  await expect(scene).toBeVisible();
  await expect(scene).toHaveAttribute('viewBox', manifest.viewBox);
  const images = scene.locator('image[data-piece]');
  await expect(images).toHaveCount(layers.length);

  const pictureBounds = await scene.boundingBox();
  const viewport = page.viewportSize()!;
  expect(pictureBounds).not.toBeNull();
  expect(pictureBounds!.x).toBeGreaterThanOrEqual(0);
  expect(pictureBounds!.y).toBeGreaterThanOrEqual(0);
  expect(pictureBounds!.x + pictureBounds!.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(pictureBounds!.y + pictureBounds!.height).toBeLessThanOrEqual(viewport.height + 1);
  expect(pictureBounds!.width / pictureBounds!.height).toBeCloseTo(1600 / 900, 2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);

  if (layers.length === 0) {
    await expect(scene).toHaveAccessibleDescription(/dark starfield/i);
  } else {
    await expect(scene).toHaveAccessibleDescription(/visible components include/i);
  }

  const servedPaths = new Set<string>();
  for (const [index, piece] of layers.entries()) {
    const image = images.nth(index);
    await expect(image).toHaveAttribute('data-piece', piece.id);
    const href = await image.getAttribute('href');
    expect(href).toBeTruthy();
    const asset = new URL(href!, page.url());
    expect(asset.origin).toBe(new URL(page.url()).origin);
    expect(asset.pathname).toMatch(/\.svg$/);
    expect(servedPaths.has(asset.pathname)).toBe(false);
    servedPaths.add(asset.pathname);
    const assetResponse = await request.get(asset.href);
    expect(assetResponse.ok()).toBe(true);
    expect(assetResponse.headers()['content-type']).toContain('image/svg+xml');
    const source = await assetResponse.text();
    const actual = await page.evaluate((documentText) => {
      const svg = new DOMParser().parseFromString(documentText, 'image/svg+xml').documentElement;
      return { tag: svg.localName, namespace: svg.namespaceURI, viewBox: svg.getAttribute('viewBox') };
    }, source);
    expect(actual).toEqual({ tag: 'svg', namespace: 'http://www.w3.org/2000/svg', viewBox: manifest.viewBox });
  }

  if (process.env.STATION_REQUIRE_COMPLETE === '1') expect(layers).toHaveLength(manifest.pieces.length);
  expect(errors).toEqual([]);
  await testInfo.attach('station', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });
});
