# La Taste French Boutique

A local Next.js 16 App Router site for La Taste in Rice Village, Houston.

## Preview

On macOS, double-click `Start-La-Taste.command` inside this folder. The launcher starts the loopback-only development server and opens the site once it responds. Keep the Terminal window open. Press Control+C to stop.

From this folder, you can also use `npm run dev` and open <http://localhost:3000>. The app uses the installed packages in its parent workspace. For a standalone copy, install Node.js 20.9 or later and run `npm ci` first.

The optional local file `La-Taste-Preview.html` is an offline snapshot with embedded photos and hash navigation. It is excluded from version control.

## Nanhu preview

The workspace build exports this site with the base path `/latasteboutique` and copies the output to the agency app’s public directory. The preview host serves the six pages through `proxy.ts`. The production build command at the repository root is `npm run build`. Keep that command in the Vercel project so the boutique is rebuilt with each release.

To test the integration from the repository root, run `npm run build:lataste`, then `npm run dev`, and open <http://preview.localhost:3000/latasteboutique>. Run the export again after editing the boutique. Its standalone dev server still runs at the root path.

## Content

- Change the contact details, categories, and photographed pieces in `app/catalog.ts`. Search and favorites use the same list. The heart saves a selection in the visitor’s browser. Email links open drafts in the visitor’s mail app.
- Store hours and the story are in `app/page.tsx`. The three feature slides are in `app/hero.tsx`. The photo viewer and its credits are in `app/gallery.tsx`. Images and web fonts are served locally.
- The interior photograph, owner’s origin story, and contact information come from [La Taste on Facebook](https://www.facebook.com/LaTasteBoutique/). Regular hours are from the [Google Maps listing](https://maps.app.goo.gl/iXG9Yc3kMaZpLX8s8). The [business description](https://www.whereorg.com/la-taste-french-boutique-36646093) supplies the 1985 opening year.
- All product and store photography comes from real displays. It shows a changing selection over several years. Confirm current stock and publication rights with La Taste and the photographers before public launch. The preview asks search engines to skip indexing. Anyone with the link can view it.

## Photo sources

Images are stored as WebP files in `public/images`. The larger files support full-screen viewing. Smaller Facebook images are confined to catalog and collection cards and their details.

### La Taste on Facebook

| File | Original post |
| --- | --- |
| boutique.webp | [The shop’s interior](https://www.facebook.com/photo.php?fbid=156199913176000) |
| window.webp | [Front window in daylight](https://www.facebook.com/photo.php?fbid=235289418600382) |
| sylvie.webp | [Sylvie’s painted pottery](https://www.facebook.com/photo.php?fbid=320329730096350) |
| belle-amour.webp | [Belle d’Amour](https://www.facebook.com/photo.php?fbid=1241175094678471) |
| pottery.webp | [Painted plate](https://www.facebook.com/photo.php?fbid=10156668599272091) |
| home.webp | [Gift display](https://www.facebook.com/photo.php?fbid=1768047591991216) |
| teapot.webp | [Wildflower teapot](https://www.facebook.com/photo.php?fbid=400473465415309) |
| sunburst.webp | [Striped bowl](https://www.facebook.com/photo.php?fbid=304152618380728) |
| occitane.webp | [L’Occitane sets](https://www.facebook.com/photo.php?fbid=1768492791946696) |
| huxter.webp | [Huxter lip balms](https://www.facebook.com/photo.php?fbid=1710090644453578) |
| soaps.webp | [Floral soaps](https://www.facebook.com/photo.php?fbid=1558515862944391) |
| citronnier.webp | [Fleur de Citronnier](https://www.facebook.com/photo.php?fbid=1240314538097860) |
| diffuser.webp | [Botanical diffuser](https://www.facebook.com/photo.php?fbid=1241175088011805) |
| cruets.webp | [Glazed cruets](https://www.facebook.com/photo.php?fbid=10156689165877091) |
| tapers.webp | [Taper candles](https://www.facebook.com/photo.php?fbid=194103756052282) |

### Visitor photos on [Google Maps](https://maps.app.goo.gl/iXG9Yc3kMaZpLX8s8)

| Photo | Contributor | Displayed date |
| --- | --- | --- |
| storefront, counter | Çħtħøňăťøş Ħøųşťițæńīą | November 2026 |
| bath | Juno Sat-Vollhardt | March 2021 |
| fragrance | Eli Cordova | July 2017 |
| sweets | Kate Block | March 2025 |

## Checks

Run `npm run lint` and `npm run build`. To serve the production build locally, stop any dev server on the same port and run `npm start`.
