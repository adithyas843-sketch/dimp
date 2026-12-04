DIMPLE'S BIRTHDAY WEBSITE — CAKE LAYER VISIBILITY PATCH

This package fixes the cake assembly scene where the completed cake photo and the decorative plate were covering the animated layers.

What changed:
- The finished cake photograph is hidden while the cake is being assembled.
- The CSS sponge layers and cream layers are explicitly positioned and animated above the cake stand.
- Ganache and berries appear after the sponge/cream layers.
- The completed cake photograph fades in only after the assembly sequence.
- Candle lighting, blow-out and cutting interactions remain in the JavaScript flow.

Deploy:
1. Download and extract this ZIP.
2. In Cloudflare Pages, replace the existing deployed assets with the CONTENTS of this folder.
3. Ensure index.html is at the root.
4. Create a new deployment.
5. Open the site in a private/incognito tab or hard-refresh to avoid cached CSS/JS.

Do not upload only style.css. Replace the full site assets so the HTML, CSS and JavaScript are from the same build.
