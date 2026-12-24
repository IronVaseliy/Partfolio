Optional: self-hosting fonts
----------------------------
The site loads Cormorant Garamond and DM Sans from Google Fonts (see <head> in index.html).
To work fully offline, download the .woff2 files into this folder and add @font-face rules
at the top of css/style.css. Until then the CSS falls back to Georgia / system-ui.
