# LABUBU — Scrollytelling V7

## Run
Unzip the whole folder, open it in VS Code, then run `npm start` (Node.js installed). Open http://localhost:8080 . Alternatively use VS Code Live Server on index.html. Do not double-click index.html (3D model requires HTTP).

No npm install is needed. The original Three.js vendor bundle and model files are retained. The page uses CSS sticky positioning, native scroll, requestAnimationFrame, IntersectionObserver, SVG charts and the original Woofle carousel. Chinese fonts use existing stylesheet/fallback; no new fonts bundled. The game uses the original four rounds and existing Web Audio logic; its claims are dialogue, not independently verified research findings. Closing the dialog preserves iframe state. Tier list remains at mini-game.html and is not in this part of the story. The Fan Meeting sequence consists of 165 frames extracted at 6 fps from the actual 27.5-second video.

## Files
- index.html: article and section structure
- story.css: first-page beige (#f7f5ee), typography, sticky layouts and transitions
- story.js: scrolling, chart rendering, chart hover and keyboard focus, image sequence, dialogs
- story-data.js: June points / monthly Weibo count data
- story-assets/: original charts and images, source videos and derived cropped clouds/sequence
- app.js, vendor.js, assets/: existing 3D viewer, model and scroll camera addition
- celebrity-carousel.js/.css: original draggable carousel and Lisa handoff
- labubu-vs-molly/: existing original game (minor pause message integration)

## Data caveats
The source files supplied were mainly chart screenshots, not complete CSVs. Long-term and yearly time-series are original images (click to enlarge); no fabricated daily curves. Short HK values read approximately from supplied graph. The 175-day gap is between two identified peaks, not proof of a causal delay. Separate sources/index scales. June five points are not a complete daily series. 413 Weibo posts is an observed sample limit. Bilibili word clouds retain original weights; Hong Kong uses the original rectangular word cloud (no underlying frequencies to accurately repack into a shape). The Bilibili 393/71 negative-share chart is archived but not shown pending denominator confirmation. Weibo 98.11% brand/IP classification needs method check. Sample dates and sentiment coding rules remain to be supplied. Li Jiaqi story uses original interview wording; no authentic collection photo supplied/verified, so an explicitly labelled Labubu illustration is used. Confirm photo/video rights and interview consent before publication. No causal claim that negativity drove virality.

## Verification
JavaScript syntax checked with Node; HTML duplicate IDs, chart mounts and local asset references verified. Full browser runtime and visual regression testing were blocked by the execution environment (ERR_BLOCKED_BY_ADMINISTRATOR), so verify animation timing and mobile layout in your own browser. If port 8080 is in use, run `PORT=8765 npm start` (macOS/Linux) and visit http://localhost:8765.
