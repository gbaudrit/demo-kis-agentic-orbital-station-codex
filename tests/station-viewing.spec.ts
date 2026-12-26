import { expect, test, type Page } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { copyFile, mkdir, mkdtemp, realpath, rm } from 'node:fs/promises';
import { dirname, isAbsolute, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, preview } from 'vite';
import type manifestType from '../orbital-station-puzzle.json';

const station = fileURLToPath(new URL('../', import.meta.url));
const configFile = join(station, 'vite.config.ts');
const manifest = JSON.parse(readFileSync(join(station, 'orbital-station-puzzle.json'), 'utf8')) as typeof manifestType;
const ordered = [...manifest.pieces].sort((a, b) => a.layer - b.layer);
const partialIds = new Set(['hub-hull', 'hub-connectors', 'hub-glazing', 'hub-details', 'truss-joints', 'truss-rails']);
const partialPieces = ordered.filter((piece) => partialIds.has(piece.id));
const unavailable = (pieces: typeof ordered) => pieces.filter((piece) => !existsSync(join(station, piece.path)));

async function viewBuild(root: string, view: (url: string) => Promise<void>) {
  const server = await preview({
    root,
    configFile,
    preview: { host: '127.0.0.1', port: 0 },
  });
  try {
    const address = server.httpServer.address();
    if (!address || typeof address === 'string') throw new Error('Station preview needs a TCP address');
    await view(`http://127.0.0.1:${address.port}/`);
  } finally {
    server.httpServer.closeAllConnections();
    await new Promise<void>((resolve, reject) => {
      server.httpServer.close((error) => error ? reject(error) : resolve());
    });
  }
}

async function checkViewing(page: Page, url: string, pieces: typeof ordered) {
  const failures: string[] = [];
  const responses = new Map<string, number>();
  const favicon = (resource: string) => URL.canParse(resource) && new URL(resource).pathname === '/favicon.ico';
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('requestfailed', (request) => {
    if (!favicon(request.url())) failures.push(request.url());
  });
  page.on('response', (response) => {
    if (favicon(response.url())) return;
    if (!response.ok()) failures.push(`${response.status()} ${response.url()}`);
    if (response.request().resourceType() === 'image') responses.set(response.url(), response.status());
  });

  const navigation = await page.goto(url);
  expect(navigation?.ok()).toBe(true);
  const scene = page.getByRole('img', { name: manifest.name });
  await expect(scene).toBeVisible();
  await expect(scene).toHaveAttribute('viewBox', manifest.viewBox);
  await expect(scene).toHaveAccessibleDescription(
    'Front-facing view over a dark starfield. Visible components include ' +
      new Intl.ListFormat('en').format(pieces.map(({ name }) => name)) + '.',
  );

  const layers = scene.locator('image[data-piece]');
  await expect(layers).toHaveCount(pieces.length);
  const actual = await layers.evaluateAll((images) => images.map((image) => ({
    id: image.getAttribute('data-piece'),
    href: image.getAttribute('href'),
  })));
  expect(actual.map(({ id }) => id)).toEqual(pieces.map(({ id }) => id));
  const assets = actual.map(({ href }) => {
    expect(href).toBeTruthy();
    const asset = new URL(href!, url);
    expect(asset.origin).toBe(new URL(url).origin);
    expect(asset.pathname).toMatch(/\.svg$/);
    return asset.href;
  });
  expect(new Set(assets).size).toBe(pieces.length);
  await expect.poll(() => [...responses.keys()].sort()).toEqual([...assets].sort());
  expect([...responses.values()]).toEqual(Array(pieces.length).fill(200));
  expect(failures).toEqual([]);

  const bounds = await scene.boundingBox();
  const viewport = page.viewportSize()!;
  expect(bounds).not.toBeNull();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.y).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(viewport.height + 1);
  expect(bounds!.width / bounds!.height).toBeCloseTo(1600 / 900, 2);
  const documentSize = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight,
  }));
  expect(documentSize.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(documentSize.height).toBeLessThanOrEqual(viewport.height + 1);
}

test('opens the complete station with every intended piece', async ({ page }) => {
  const missing = unavailable(ordered);
  test.skip(missing.length > 0 && process.env.STATION_REQUIRE_COMPLETE !== '1', 'A partial checkout has no full scene to verify');
  expect(missing.map(({ id }) => id)).toEqual([]);
  expect(ordered).toHaveLength(38);

  await viewBuild(station, (url) => checkViewing(page, url, ordered));
});

test('opens a partial station without requesting omitted pieces', async ({ page }, testInfo) => {
  expect(partialPieces).toHaveLength(partialIds.size);
  const missing = unavailable(partialPieces);
  test.skip(missing.length > 0 && process.env.STATION_REQUIRE_COMPLETE !== '1', 'The partial fixture needs the six real hub and truss pieces');
  expect(missing.map(({ id }) => id)).toEqual([]);

  await mkdir(testInfo.outputDir, { recursive: true });
  const temporary = await realpath(testInfo.outputDir);
  const fixture = await mkdtemp(join(temporary, 'orbital-station-viewing-'));
  try {
    for (const file of ['index.html', 'orbital-station-puzzle.json', 'src/main.ts', 'src/styles.css', ...partialPieces.map(({ path }) => path)]) {
      const target = join(fixture, file);
      await mkdir(dirname(target), { recursive: true });
      await copyFile(join(station, file), target);
    }

    await build({ root: fixture, configFile, logLevel: 'error' });
    await viewBuild(fixture, (url) => checkViewing(page, url, partialPieces));
  } finally {
    const location = relative(temporary, await realpath(fixture));
    if (isAbsolute(location) || !/^orbital-station-viewing-[a-zA-Z0-9]+$/.test(location)) {
      throw new Error('Unexpected temporary station fixture path');
    }
    await rm(fixture, { recursive: true, force: true });
  }
});
