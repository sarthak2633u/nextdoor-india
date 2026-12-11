# NextDoor India

NextDoor India is a static demo hosted on GitHub Pages. It includes sample societies and resident profiles; searches and resident filters work in the browser. Booking and host forms only show a demo confirmation and do not save or send requests.

## Live site

After the GitHub Pages workflow completes, the site is available at:

<https://sarthak2633u.github.io/nextdoor-india/>

## Deploy

Before the first deployment, enable GitHub Pages in **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. After that, each push to `master` builds and deploys the static site.

## Run locally

Use Node.js 24 LTS:

```bash
npm ci
npm run dev
```

The production build exports static files to `out/`:

```bash
npm run lint
npm run build
```
