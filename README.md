# Personal website

My personal website and resume, built with [Astro](https://astro.build) and TypeScript.

## Getting started

You need Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

The site runs at <http://localhost:4321>.

## Scripts

| Command           | What it does                                                           |
| ----------------- | ---------------------------------------------------------------------- |
| `npm run dev`     | Starts the development server                                          |
| `npm run check`   | Type-checks the project                                                |
| `npm run lint`    | Looks for likely mistakes with ESLint                                  |
| `npm test`        | Runs the unit tests                                                    |
| `npm run format`  | Formats the code with Prettier                                         |
| `npm run build`   | Builds the production site into `dist/`                                |
| `npm run cv`      | Creates the CV as a PDF in `dist/`, after a build. Needs Google Chrome |
| `npm run preview` | Serves the production build locally                                    |

Formatting, linting, types, tests, the build and the CV are checked on every pull request.

The CV uses the same data as the site. The download button only works after `npm run build` and `npm run cv`, so use `npm run preview` to try it.

## Project structure

```
public/          Static files, served as they are
scripts/         Creates the CV as a PDF
src/
  components/    One component per page section
  data/          Site content, such as work experience
  lib/           Small helper functions and their tests
  layouts/       The HTML shell shared by pages
  pages/         Routes
  styles/        Stylesheets. Colours, type and spacing live in tokens.css
```
