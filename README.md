# Equilibrist

**Opening Moves**: a visual reading companion to game theory, after Martin J. Osborne's *An Introduction to Game Theory*. The sister site of [Theory Gambit](https://theorygambit.github.io/). Read a page here, then play the idea there.

Live at `https://theorygambit.github.io/equilibrist/`

## What is in it

- **Home**: the Theory Gambit hero animation, a hypergame demo with a link to play it, the book drawn as a ring of chapters, and a path into the games.
- **Reader**: typed pages, one at a time with a swipe or in one scrolling column. Tables are real data tables; the drawings are new SVG in the Theory Gambit line style (circle, cross, diamond).
- **Reading notes** that open from small numbers in the text and can be stepped through.
- **Contents and search**: every chapter with progress, full text search across every page, or type a page such as `1.4`.
- **Bookmarks with notes**, **reading progress**, **daily goal and streak**, a **back chip** after a long jump, and a hairline progress bar.
- **Display**: Auto, Void (dark) or Bone (light) theme, seven text sizes, Pages or Scroll mode.
- A real link for every page (`/equilibrist/read/ch01-p04`), installable as an app, no backend, no account.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173/equilibrist/
npm test           # checks the book: numbering, notes, exhibits, drawings
npm run build
```

Adding chapters: see [docs/ADDING_CHAPTERS.md](docs/ADDING_CHAPTERS.md).

## Deploy

Settings, Pages, Source: **GitHub Actions** (once). Every push to `main` runs `.github/workflows/deploy.yml`: install, typecheck, test the book, build, publish. The repo must be named `equilibrist` under the `theorygambit` account so it serves at `/equilibrist/`. `404.html` is a copy of `index.html`, which lets page links open directly.

## Structure

```
src/book        types, chapter list, catalog, full text search
src/data        one file per chapter
src/figures     the SVG drawings and the decision diagram
src/page        page renderer: tables, exhibits, notes, inline markup
src/reader      reader screen and its sheets
src/library     contents screen and the chapter ring
src/home        home sections (hero animation from Theory Gambit)
src/services    settings, bookmarks, progress, reading stats, router
src/styles      Theory Gambit tokens and styles, plus page.css and reader/
tools           test-book.ts
```
