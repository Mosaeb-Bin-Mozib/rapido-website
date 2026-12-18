# Rapido Logistics Ltd: website

A scroll-driven 3D website. As you scroll, a reach stacker loads a container onto a truck, and the truck drives to the port. A ship then sails out to sea and a plane passes through the clouds. After that come the services, process, gateways and quote sections.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site in one file: HTML, CSS and JavaScript (the 3D scene is built with Three.js) |
| `logo-dark.png` | Logo with silver text, for dark backgrounds |
| `logo-light.png` | Logo with navy text, for light backgrounds |

Keep all three files in the same folder.

## Open it on your computer

The page loads the logos into the 3D scene, so browsers need it served over http instead of opened by double-clicking. In this folder, run one of these:

```
python3 -m http.server 8000
# or
npx serve .
```

Then open http://localhost:8000 in your browser.

## Put it online

Upload the folder as a static site. Any of these work, and no build step is needed:
- **Netlify** or **Cloudflare Pages:** drag and drop the folder.
- **GitHub Pages:** push the files to a repository and turn on Pages.
- **Any web host or cPanel:** upload the three files to `public_html`.

## Libraries (loaded from CDNs, internet needed)
- Three.js r128: https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js
- Lenis 1.1.13 (smooth scrolling): https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js
- Google Fonts: Saira and Inter

## Replace before going live
- **Contact details** in the quote section and footer are samples. Search `index.html` for "sample" and put in your real phone, email and address.
- **Quote form:** it already works. Requests are emailed instantly to `mozib.mosaeb@gmail.com` through EmailJS, in the branded design in `email/quote-request-email.html`, which the page builds and sends.
  - The settings are in `index.html` under `const EMAILJS = {service, template, key}`. If you blank them, the form falls back to FormSubmit.
  - The EmailJS template content must be exactly `{{{html}}}` (typed in its Code Editor), with Subject `{{subject}}` and Reply To `{{email}}`.
  - Visitors get an instant thank-you. Each request waits in their browser and is retried until it's delivered.
  - The free EmailJS plan allows 200 emails a month.
- **Client quotes:** the "Trusted by exporters and importers" section has empty slots ready for real client testimonials.
- **"4 Gateways" stat:** confirm the number is right for your business.

## Editing tips
- Brand colours are CSS variables at the top of `index.html`: `--og` is the orange gradient and `--nv` is the navy gradient.
- The scroll story timing lives in the script (look for `ss(p, ...)` ranges). `p` runs from 0 to 1 across the story section.

## About page
`about.html` is the About Us page. Its 3D Earth uses `img/earth-day-s.webp`, `img/earth-day.webp` and `img/earth-night.webp` (NASA Blue Marble and Earth at Night imagery, public domain). Keep the `img` folder next to the page.

## Speed
`sw.js` caches the 3D library, fonts and images in the visitor's browser after the first visit, so reloads are much faster. Pages themselves are always fetched fresh when online. It only switches on at the live github.io address. Logos load as `.webp`; the `.png` logos stay for the quote email.
