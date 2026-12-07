# Liquid Glass preview

This is a staged integration, not a replacement for Ledger's database, router, or budgeting logic.
Original upstream files are copied without modification from bilalgursen/liquid-glass commit
6dedc5d0e7f54b04740bf250d82dab23f9f0a72e, under the MIT licence.

Official guidance: https://liquidglass.onemorethink.dev/docs/ai
Layout: https://liquidglass.onemorethink.dev/docs/layout

Run with Node 22.12+:
```sh
npm install
npm run build
npm run dev
npm run preview
```

The first slice uses the official GlassButton for Settings, the Today metric switch,
Forecast information, and the primary expense recording controls. Existing controls stay
as fallback. The app retains its native navigation, receipt picker, and add button gestures.
Tailwind's preflight is intentionally not loaded. The engine is bundled locally;
no runtime CDN is required. The build emits local static JavaScript and CSS in glass-assets/. Both files are included in the original service worker shell.

Test on a separate origin before deployment, with sample data or a deliberately imported backup.
The owner approved deployment after backing up the ledger. The production URL and database schema remain the same. Build verification does not substitute for iPhone interaction and performance testing. A separate origin has its own IndexedDB, as expected.
