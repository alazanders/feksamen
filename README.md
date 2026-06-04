# Fram

Sustainable food delivery webshop for my exam at Oslo Nye Fagskole. Fictional brand — local farms in Norway. Built with HTML, CSS, and vanilla JS (no framework).

## Setup

Clone the repo. Copy `js/config.example.js` to `js/config.js` and put your OpenAI key in there. Don't commit `config.js`.

For index, products, and checkout you can use Live Server.

Chat needs the small Node server because of CORS:
run in terminal
```
node server.js

```

Then open http://localhost:3000/chat.html

## What's on the site

- **Home** — landing, how it works, featured products
- **Products** — full grid from the design
- **Chat** — asks OpenAI about Fram / local food (demo only)
- **Checkout** — cart from localStorage, fake order
- **Newsletter** — footer form with validation

## How it fits the assignment

**Functionality** — cart, checkout flow, newsletter validation, chat works with the API.

**Code** — semantic HTML, CSS split into files, JS split by page/feature.

**Design** — follows the Figma/layout we got in class.

**Responsive** — mobile-first, breakpoints for tablet and desktop.

**Accessibility** — skip link, landmarks, keyboard menu, focus styles, ARIA on forms and mobile nav.

**API** — OpenAI through `server.js`, loading spinner, error message if it fails.

**Performance** — images stored locally, no big libraries.

**Docs** — this file plus reflective journal (separate PDF).

 