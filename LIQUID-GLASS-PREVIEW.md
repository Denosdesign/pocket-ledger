# Liquid Glass preview

This is a staged integration, not a replacement for Ledger's database, router, or budgeting logic.
Original upstream files are copied without modification from bilalgursen/liquid-glass commit
6dedc5d0e7f54b04740bf250d82dab23f9f0a72e, under the MIT licence.

Official guidance: https://liquidglass.onemorethink.dev/docs/ai
Layout: https://liquidglass.onemorethink.dev/docs/layout

Run with Node 22.12+:
```sh
npm install
npm run dev
npm run build
npm run preview
```

The first slice uses the official GlassButton for Settings, the Today metric switch,
Forecast information, and the primary expense recording controls. Existing controls stay
as fallback. The app retains its native navigation, receipt picker, and add button gestures.
Tailwind's preflight is intentionally not loaded. The engine is bundled locally;
no runtime CDN is required. The build copies PWA assets and caches the hashed bundle.

Test on a separate origin before deployment, with sample data or a deliberately imported backup.
Do not deploy this experimental branch to the existing production PWA until the build,
iOS WebGL/CSS fallback, offline reload, focus, dismiss behaviour, receipt picker and add gestures
have been verified. A separate origin has its own IndexedDB, as expected.
