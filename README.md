# Ofir Nadav's portfolio

The source code of [ofirnadav.com](https://ofirnadav.com), the personal portfolio of Ofir Nadav, Senior AI Developer.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | Introduction, projects, skills and a short bio |
| `/portfolio` | Companies Ofir has worked with, the role at each one, and links to their sites |
| `/about` | Photo, professional summary and CV |

Any other path shows a "page not found" message.

## Built with

- [Angular](https://angular.dev) 22 and TypeScript 6
- Sass and Bootstrap 3
- jQuery plugins for the background slider, typing effect and scroll animations (in `src/lib`)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)

## Getting started

You need Node.js 22.22.3 or later in version 22, 24.15 or later in version 24, or version 26 and up. With [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install 24
nvm use 24
```

Install the dependencies and start the site:

```bash
npm ci
npm start
```

Then open <http://localhost:4200>. The page reloads when you change a source file.

## Updating the content

| To change | Edit |
| --- | --- |
| Companies on the portfolio page | `src/app/portfolio/companies.ts` |
| Company screenshots | `src/assets/img/companies/` |
| Animated homepage headline | `typed()` in `src/app/app.service.ts` |
| Homepage introduction | `src/app/homepage/main-view/main-view.component.html` |
| Short bio on the homepage | `src/app/homepage/about-me/about-me.component.html` |
| About page | `src/app/about/about.component.html` |
| Tab title and search description | `src/index.html` |
| Logo, photo and icons | `src/assets/img/` |
| Shared styles | `src/assets/scss/_style.scss` |

The CV is in `src/assets/docs/`. If you rename the file, update every link to it:

```bash
grep -rn "CV.pdf" src/app
```

## Build and deploy

Build the site into `dist/`:

```bash
npm run build -- --output-hashing=all
```

`--output-hashing=all` gives each script and stylesheet a new name when it changes, so visitors don't get an old cached copy.

Don't add `--configuration production`. That configuration still uses the `extractCss` option, which Angular no longer supports, so the build fails.

Deploy `dist/` with the [Firebase CLI](https://firebase.google.com/docs/cli). You need access to the `ofir-nadav` Firebase project:

```bash
firebase login
firebase deploy --only hosting
```

The site is then live at [ofir-nadav.web.app](https://ofir-nadav.web.app) and [ofirnadav.com](https://ofirnadav.com). The custom domain goes through Cloudflare, which can keep showing an old image for up to four hours if you replace it without renaming it.

## Security checks

```bash
npm audit
```

The `overrides` section in `package.json` makes Angular's build tool use patched versions of `terser` and `http-proxy-middleware`. After an Angular update, check whether it's still needed.

## Tests

There are no working automated tests. `ng test` and `ng e2e` are still configured, but Karma and Protractor aren't installed. Check changes in the browser before you deploy.
