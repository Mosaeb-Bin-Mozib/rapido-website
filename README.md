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
- **Quote form:** it already works. Each request is emailed to `mozib.mosaeb@gmail.com` through the free FormSubmit service (formsubmit.co).
  - **One-time activation:** the first time someone submits the form on the live site, FormSubmit sends an "Activate Form" email to that address. Click **Activate Form** in it. From then on, every quote request arrives as an email, and hitting Reply goes straight to the customer.
  - **To change the address,** edit `QUOTE_TO` in `index.html`.
  - **To hide your email from the page source,** FormSubmit's activation email gives you a random code. Put that code in `QUOTE_TO` in place of the email address.
  - The form needs to be on a real website, such as GitHub Pages or your own domain, to send. Opening `index.html` straight from your computer won't deliver emails.
- **Client quotes:** the "Trusted by exporters and importers" section has empty slots ready for real client testimonials.
- **"4 Gateways" stat:** confirm the number is right for your business.

## Editing tips
- Brand colours are CSS variables at the top of `index.html`: `--og` is the orange gradient and `--nv` is the navy gradient.
- The scroll story timing lives in the script (look for `ss(p, ...)` ranges). `p` runs from 0 to 1 across the story section.
