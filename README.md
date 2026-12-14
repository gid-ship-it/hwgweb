# Here We Go Journeys – Website

Static website (HTML, CSS, JavaScript). No build step.

## Structure
- `index.html` – page markup
- `css/styles.css` – all styling
- `js/data.js` – safari packages, Nairobi excursions, services
- `js/main.js` – rendering, filters, itinerary modal, WhatsApp inquiry form
- `images/` – logo (`logo.png`) and all site photos (.avif)

## Inquiries
The "Request for Customized Packages" form opens WhatsApp (+254 748 035 242)
with the request pre-filled. To change the number, edit `WHATSAPP_NUMBER`
at the top of the form section in `js/main.js` and the fallback link in `index.html`.

## Publish with GitHub Pages
Repo > Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
