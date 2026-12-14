# V8.0 — Full Article Integration

Based on the provided V7.9 Floating Phone ZIP, without modifying the original.

- Integrated the supplied Chinese long-form article into 18 normal-flow reading sections, and added the long-term search interpretation within its existing figure section. Approximately 3,736 Chinese characters in the newly added article sections, excluding other existing text. This is a character count, not an English word count.
- Retained the three games, 3D models, charts, the celebrity timeline, word-cloud shared transition, and the collector orbit/zoom transition.
- Added a 3D closing scene using the original Labubu GLTF, lazy loaded, with static fallback and reduced-motion support. Replaced the previous OUR INSIGHT with the emotional narrative and two unopened boxes. Added 04/05 navigation and article chapter links.
- Added inline links for Berger et al. (2010), Burton & Jacobsen (1999), and Belk (1988), checked against their publication information. No new interview facts or new market samples were independently verified.
- Chinese Baidu keyword peak has conflicting values in supplied material (30,182 vs 30,102); the precise value is omitted in the narrative until confirmed. Interview dates 10/31 and 11/1 retain the supplied month/day, year not independently confirmed. Verify quotes against recordings, interview dates, price types, and chart sampling before submission. The collection photo is explicitly illustrative, not the interviewee's collection. The existing chart approximations are retained and labeled.
- No new market data fabricated. Existing charts and source images are retained. Existing Chapter 03 Chart.js uses a CDN, so internet access is needed for it.
- Checked: new/edited JavaScript syntax, duplicate DOM IDs (none), navigation links, local img/script/iframe paths, local server HTTP 200. Chromium launch succeeded, but its local navigation returned ERR_BLOCKED_BY_ADMINISTRATOR. Full visual, interaction, and mobile verification NOT completed. The added ending's WebGL render also requires testing on the user's Mac.

Preview: `PORT=8084 npm start`, open http://127.0.0.1:8084/ (or VS Code Live Server).
