# Tacos la Perla

![Tacos la Perla screenshot](./src/img/Screenshot%202026-12-07%20142238.png)

A restaurant website made with JavaScript and webpack. It is a project for [The Odin Project](https://www.theodinproject.com/).

**Live page:** https://blackcat13656.github.io/restaurant-page/

## Features

- Three tabs: Home, Menu, and About
- The page content is built with JavaScript
- Each tab is its own module
- Fade-in animation when you change tabs
- Works on phones and computers

## Built with

- HTML
- CSS
- JavaScript (ES modules)
- webpack

## Coding style

- **Modular:** each tab is its own file. I use `import` and `export`.
- **Functional:** I write small functions, like `createHome` and `createMenu`. Each one does one job.
- **Imperative DOM code:** I make elements step by step with `createElement`, `appendChild`, and `textContent`.
- **IIFE (module pattern):** the `(() => { ... })()` in `index.js` runs by itself and keeps its variables private.
- **Modern JavaScript (ES6):** arrow functions, `const`, and template strings.

## Run it on your computer

1. Clone the repo:
   ```
   git clone YOUR_REPO_URL
   ```
2. Go to the folder and install the packages:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npx webpack serve
   ```
4. Open http://localhost:8080 in your browser.

## What I learned

- How to split code into modules with `import` and `export`
- How to set up webpack
- How to build a page with the DOM
- How to deploy with GitHub Pages

## Author

Ekan Essien-Udoedi
