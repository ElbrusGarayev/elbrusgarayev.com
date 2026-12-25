# elbrusgarayev.com

Static personal site. No build step, so you can deploy the folder as-is (GitHub Pages, Netlify, Cloudflare Pages, Vercel).

```
index.html              content and markup
assets/css/styles.css   design system (tokens → components → sections → motion)
assets/js/main.js       theme, nav, scroll reveal, active section
assets/js/i18n.js       Azerbaijani and Russian texts
assets/js/apps.js       the list of apps (edit this to add one)
assets/js/gallery.js    app cards and the photo/video viewer
assets/apps/<id>/       icon, screenshots and videos of each app
assets/img/favicon.svg
assets/resume/          put Elbrus-Garayev-Resume.pdf here
```

Local preview: `python3 -m http.server 4321`

## Placeholders to replace
Content was filled in from LinkedIn (Nov 2026). Still to do:
- Resume PDF: `assets/resume/Elbrus-Garayev-Resume.pdf`
- Experience highlights: the ISO 20022 (MX) bullet is from LinkedIn. The other bullets are general descriptions, so review them.

## Extending
- **Role / certification:** duplicate the commented `<li>` in `index.html`.
- **Portrait:** add `assets/img/portrait.jpg`, set it as the `src` on the `<img>` in `.hero__portrait`, and remove `hidden`. The hero then switches to two columns.
- **Apps:** put the icon, screenshots and videos in `assets/apps/<id>/` and add an object to `assets/js/apps.js` (the format is at the top of that file). While the list is empty the section is hidden and the menu says "Soon"; the first app switches both on. Each app has its own link: `elbrusgarayev.com/#apps/<id>`.
  - Videos: MP4 (H.264), ideally under 10 MB, with a `poster` image. GitHub refuses files over 100 MB.
  - Installers (.dmg, .apk …) belong in the app's own GitHub repo under Releases, not here.
- **Languages (EN · AZ · RU):** English text lives in `index.html`. To translate an element, add `data-i18n="key"` to it and put the key under `az` and `ru` in `assets/js/i18n.js`. The language comes from `?lang=`, then the visitor's saved choice, then their browser language, and falls back to English.
- **Theme:** every color lives in the `:root` tokens (light) and the two dark blocks in `styles.css`.
