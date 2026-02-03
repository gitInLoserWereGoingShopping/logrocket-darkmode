# LogRocket Neon Dark Mode Toggle (Extension)

A Chrome/Edge-compatible extension that adds a neon purple + teal dark mode and a moon/sun toggle on LogRocket blog pages.

## Install (Chrome / Edge)

1. Open the extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the `extension` folder in this repo.

## Usage

- Visit any LogRocket blog article: https://blog.logrocket.com/
- Use the floating moon/sun toggle to switch themes.
- The choice is saved in `localStorage` per site.

## Notes

- The toggle is positioned top-right on desktop and bottom-right on smaller screens.
- Styles are scoped to LogRocket blog pages via extension match patterns.
