# V8.1 — Article & Smooth Clouds
Based on V8.0 Full Article; only celebrity intro and Bilibili shared stage changed.
- Integrate existing celebrity article into the carousel on wide/tall screens; place the same article before the carousel in compact/reduced-motion/reading mode. Keep photo carousel, drag and timeline. Separate caption and controls; correct Traditional Chinese display names.
- Both Bilibili word clouds remain the original PNGs; describe 醜萌 as unique to Labubu *in these two word clouds*, not across all IPs or all comments. Retain original chart values and methodology.
- Shared figures have stable dimensions with translate3d/scale instead of per-frame width/height changes. Exit heading before revealing the chart; result container no longer captures ordinary wheel scrolling. Short/narrow displays use regular scrolling for this scene.
- Syntax checks passed. Local HTTP server responds 200; Chromium local website navigation blocked by ERR_BLOCKED_BY_ADMINISTRATOR. Isolated desktop scene at 1440×900 verified intro/photo/control bounds and four gel progress states; isolated 390×844 verified normal flow. Full-site interaction and Mac performance not verified.
