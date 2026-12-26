import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import manifest from '../orbital-station-puzzle.json';

const repo = new URL('../', import.meta.url);
const viewBox = '0 0 1600 900';
const pieces = manifest.pieces;

describe('station manifest', () => {
  it('pins the shared viewport and production inventory', () => {
    expect(Object.keys(manifest).sort()).toEqual(['integrationRef', 'name', 'pieces', 'viewBox']);
    expect(manifest.name).toBe('Orbital Research Station');
    expect(manifest.viewBox).toBe(viewBox);
    expect(manifest.integrationRef).toBe('refs/heads/integration/orbital-station');
    expect(pieces).toHaveLength(38);

    for (const field of ['id', 'path', 'branch', 'layer'] as const) {
      expect(new Set(pieces.map((piece) => piece[field])).size).toBe(pieces.length);
    }

    for (const piece of pieces) {
      expect(Object.keys(piece).sort()).toEqual(['branch', 'id', 'layer', 'name', 'path']);
      expect(piece.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(piece.name.trim()).not.toBe('');
      expect(piece.path).toBe(`src/pieces/${piece.id}.svg`);
      expect(piece.branch).toBe(`task/${piece.id}`);
      expect(Number.isInteger(piece.layer)).toBe(true);
    }
  });

  it('registers every source asset, with optional full-candidate enforcement', () => {
    const source = new URL('src/pieces/', repo);
    const present = existsSync(source)
      ? readdirSync(source).filter((entry) => entry.endsWith('.svg')).sort()
      : [];
    const expected = pieces.map((piece) => `${piece.id}.svg`).sort();
    expect(present.filter((name) => !expected.includes(name))).toEqual([]);
    if (process.env.STATION_REQUIRE_COMPLETE === '1') {
      expect(present).toEqual(expected);
    }
  });
});

const present = pieces.filter((piece) => existsSync(new URL(piece.path, repo)));

describe.skipIf(present.length === 0)('available SVG source contracts', () => {
  it.each(present)('$id uses the common viewport and internal references', ({ path }) => {
    const source = readFileSync(new URL(path, repo));
    const svg = new TextDecoder('utf-8', { fatal: true }).decode(source);
    expect(source.byteLength).toBeLessThanOrEqual(256 * 1024);
    const root = svg.replace(/^\s*<\?xml\s[^?]*\?>/, '').trimStart().match(/^<svg\b[^>]*>/);
    expect(root, path).not.toBeNull();
    expect(root?.[0]).toMatch(/\sxmlns=["']http:\/\/www\.w3\.org\/2000\/svg["']/);
    expect(root?.[0]).toMatch(/\sviewBox=["']0 0 1600 900["']/);
    expect(svg).not.toMatch(/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet|<(?:script|style|foreignObject|iframe|image|a)(?:\s|\/?>)|\son[\w:-]+\s*=|\sstyle\s*=/i);

    for (const [, reference] of svg.matchAll(/\b(?:xlink:)?href\s*=\s*["']([^"']*)["']/gi)) {
      expect(reference).toMatch(/^#[\w.-]+$/);
    }
    for (const [, reference] of svg.matchAll(/url\(\s*['"]?([^\s'")]+)['"]?\s*\)/gi)) {
      expect(reference).toMatch(/^#[\w.-]+$/);
    }
  });
});
