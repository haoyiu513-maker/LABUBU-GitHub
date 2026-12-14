# Celebrity carousel update

Run `npm start` in this folder and open the address printed by the server. Use the local server rather than opening index.html directly so the existing 3D model can load correctly.

Page 2 uses all eight existing celebrity photos, correct relative image paths, Woofle's original interpolated arc table, 4.6-second floating cycle, quartic slide easing, velocity-based drag projection, 3.2-second autoplay and expanding circular background transitions. The original embedded Archivo Black font is included locally. Buttons and arrow keys allow navigation. Autoplay pauses off screen, in background tabs and while keyboard focus is inside the carousel. Reduced-motion preferences disable autoplay and decorative motion by default.

Page 1 markup, app.js, vendor.js, style.css, danmaku.js and model assets remain unchanged.

Validation: JavaScript syntax check; simulated DOM checks for next/previous, wraparound, drag and finite layout transforms; HTML asset-reference checks; model buffer checks; byte comparisons of page 1 code and markup against the original ZIP.

Limitations: no real-browser visual or WebGL test was completed. Photos are rendered as CSS perspective planes, replacing Woofle's Three.js product meshes; lighting and perspective are therefore not pixel-identical. Original photos are cropped with object-fit: cover and have not been retouched or cut out. Page 1's existing external font requirements and server behavior are unchanged. This is a local project ZIP, not a deployed website.

## Lisa scroll transition

The carousel and following full-screen #lisa-section share a sticky stage across a 280svh scroll track. The first quarter of normalized scroll progress focuses Lisa along the original arc, regardless of the selected artist. The remaining progress interpolates the same image into the right half with Woofle's cosine easing and 14-degree destination tilt. Other photos and carousel UI use the original 1 - clamp(1.6 * progress) fade. The left half (.lisa-content) is empty for future content. No replacement image or timed entrance animation is used.

Autoplay and carousel controls pause during the transition. On reverse scroll, geometry retraces the same path and the captured carousel position returns. Floating is frozen during the transition so holding the scroll position holds the image geometry. The full-screen stage scrolls away normally at the end, preserving the existing comments and footer below it.

Additional checks: simulated interaction tests from all eight artists at 1440×900, 390×844 and 844×390; stationary-scroll geometry; paused autoplay; identical forward/reverse midpoint geometry; Lisa-only destination; rotated image stays within the right half; controls restored; homepage code and markup unchanged. These are automated geometry/DOM tests, not real-browser visual or WebGL tests. CSS perspective photos remain an adaptation of the original Three.js choreography.

## Carousel interaction fix + mini game

Added an interactive scroll runway (65% of viewport height) before the Lisa transition begins; this prevents a tiny scroll past the carousel top from immediately making controls inert. Controls now sit above the carousel hit area. Autoplay no longer stays paused indefinitely after clicking a carousel control. Scroll transition geometry remains reversible.

The supplied Tier List game is embedded after the Lisa section in mini-game.html to isolate its global styles, variables and pointer handlers from the homepage and carousel. Original game layout, drag/drop, scoring, answer reveal and reset are retained. Hosted editor runtime, telemetry, base URL and comment overlay are excluded. Images and game fonts still use the original remote URLs, so they require internet access and could expire. The game answers are the supplied code's preset answers.

Real-browser checks completed: homepage 3D canvas loaded; carousel next button changed artist; pointer drag changed artist; reverse scrolling restored controls; game images displayed; LUCK dragged into the warm tier; submit returned 1 correct answer; reveal populated answers; reset restored 0/9. Automated transition checks also passed for eight artists across three viewport geometries. Mobile touchscreen behavior was not tested on physical devices.

Open with npm start, then http://localhost:8080. Use this complete project folder rather than mixing files from older ZIPs.


## Labubu vs MOLLY addition
Added the supplied comic game as the full-screen section immediately after the Tier List mini game, before the existing comments/footer. Local images and original game files are bundled unchanged in labubu-vs-molly/. Its iframe isolates keyboard handlers, CSS and IDs from other sections. Desktop browser validation: all four rounds reached LABUBU WINS, replay restored READY and four fingers, sound toggle changed state. Physical mobile devices and audible sound output were not tested. All previous game and carousel scripts remain byte-identical to the preceding ZIP.
