# Station viewing coverage

| Route | Scenario | Fixtures | Viewports |
| --- | --- | --- | --- |
| `/` | Open the complete station and identify its visible components | Actual production build with all 38 assets from the manifest | Chromium at 1440 × 900 and 390 × 844 |
| `/` | Open a partially assembled station and see only its available components | Temporary production build using the same shell, manifest and Vite configuration with the four hub pieces and two truss pieces | Chromium at 1440 × 900 and 390 × 844 |

Both scenarios verify the accessible name and description, the 16:9 canvas inside the viewport, and the exact visible piece IDs in manifest layer order. The browser must load one same-origin SVG per visible layer, with successful responses and no application or asset request failures. The partial scenario checks that omitted pieces are absent from both the scene and its network requests.

Run `npm run build` then `npm run test:e2e -- tests/station-viewing.spec.ts`. Set `STATION_REQUIRE_COMPLETE=1` to require both scenarios and fail if either fixture lacks its source pieces. A partial checkout can run the standard browser suite while explicitly skipping scenarios whose required artwork is still unavailable.

The scenarios are automated regression coverage for [Task #120](https://github.com/gbaudrit/demo-kis-agentic-orbital-station-codex/issues/120). The integration smoke in `tests/station.smoke.spec.ts` still checks the current checkout's build.
