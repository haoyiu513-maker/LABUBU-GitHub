# LABUBU V7.4 — Shared Element / Seamless Zoom

Based on V7.3. Original assets, 3D models, all existing datasets, charts and the original mini-game are retained.

- `#controversy` is now one pinned stage. A single Labubu word-cloud image moves from the cover into the two-character comparison. Molly enters from the right. Both figures then shrink upward to reveal the existing Bilibili evidence chart. All three states are driven by scroll progress, including reverse scroll.
- The collector's three orbit cycles are preserved. The final red phrase moves from its original position to the middle, while the surrounding scene recedes. A brief red screen bridge connects the incoming oversized Chapter 03 typography; the title scales down to normal size within the same pinned stage. The former extra animated chapter block is replaced by a static-only reading-mode fallback.
- Jump-to-section and game-continue navigation are updated for the shared stages. The game launcher has a safe viewport inset. Reduced-motion/reading mode retains the full text and chart in static layout.
- Verification: JS syntax checks passed. HTML contains exactly one Labubu word-cloud image element, one Bilibili data-chart container, and unique navigation targets. Headless Chromium started but denied site navigation (`ERR_BLOCKED_BY_ADMINISTRATOR`); visual and interactive browser verification remains outstanding. No claim of full visual acceptance.

Run with VS Code Live Server or `npm start` then open the local preview URL. To verify manually, scroll from the controversy cover to the Bilibili chart and back; then scroll through the collector story's final quote to Chapter 03 and back. Test reading mode and the chapter navigation on desktop/mobile.
