# 🐶 ГавФакт / WoofFact — Random Dog Facts & Photos

A fast, lightweight, accessible single-page web app that displays a random verified dog fact and a random dog photo. Built with pure HTML, CSS, and vanilla JavaScript.

## 🚀 Features
- **Instant Fact & Photo Switching:** 42 verified dog facts stored locally (zero network delay for facts) and background preloading for the next photo from the [Dog CEO API](https://dog.ceo/dog-api/).
- **No Repeat Facts:** Ensures the same fact never appears twice in a row.
- **RU / EN Language Switcher:** Toggle between Russian and English with preference saved in `localStorage`.
- **Light & Dark Themes:** Automatically matches `prefers-color-scheme` with a manual theme toggle.
- **Copy to Clipboard:** One-click fact copying with visual confirmation.
- **Resilient Loading & Error States:** Smooth shimmer skeleton while loading and a clean retry button if an image fails to load.
- **Accessible & Keyboard-Friendly:** Semantic HTML, dynamic breed `alt` text parsed from image URLs, WCAG AA color contrast, `prefers-reduced-motion` support, and `Space` / `Enter` shortcuts for loading a new card.
- **SEO & Performance Optimized:** Zero frameworks, `width`/`height` + `aspect-ratio` to prevent layout shifts, `decoding="async"`, `fetchpriority="high"`, `display=swap` Google Font (`Nunito`), Open Graph tags, and an inline SVG emoji favicon.

## 🛠️ Technologies Used
- **HTML5** (Semantic markup, SEO/OG meta tags)
- **CSS3** (Custom properties, mobile-first responsive layout, light/dark themes, animations)
- **Vanilla JavaScript (ES6+)** (Fetch API, image preloading, `localStorage`, Clipboard API)

## 📂 Project Structure
- `index.html` — Page structure, metadata, and SEO tags
- `style.css` — Theme tokens, responsive mobile-first styles, skeleton & transitions
- `script.js` — 42 RU/EN facts, Dog CEO API integration with background preloading, i18n, theme & keyboard controls

## 🎯 How to Run
1. Clone this repository:
   ```sh
   git clone https://github.com/your-username/Random-dog-fact.git
   ```
2. Navigate to the project folder:
   ```sh
   cd Random-dog-fact
   ```
3. Open `index.html` in your browser (or serve it with any static server).

## 📜 License
This project is open-source and available under the [MIT License](LICENSE).

---
🐾 Made with ❤️ for dog lovers!
