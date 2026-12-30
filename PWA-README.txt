DON MARKET — PWA UPDATE

This ZIP contains your original Don Market website plus the files needed to install it as a Progressive Web App.

NEW FILES:
- manifest.json
- sw.js
- icons/icon-192.png
- icons/icon-512.png
- icons/apple-touch-icon.png

UPDATED:
- index.html (manifest, theme colour, description, service-worker registration)

PUBLISH:
1. Extract this ZIP on your Windows laptop.
2. Open your GitHub repository for Don Market.
3. Upload/replace the project files while preserving the folder structure.
4. Commit the changes and wait for GitHub Pages to publish.
5. Open the live HTTPS website in Chrome (Android) or Safari (iPhone).

INSTALL:
- Android: Chrome menu > Install app (or Add to Home screen).
- iPhone: Safari Share > Add to Home Screen. Enable "Open as Web App" if offered.

NOTES:
- The PWA install does not publish a native app to Google Play or the Apple App Store.
- Google sign-in, WhatsApp ordering and live Firebase features still need internet.
- The service worker caches the app shell and provides an offline homepage fallback; it does not make the full product catalogue or checkout fully offline.
