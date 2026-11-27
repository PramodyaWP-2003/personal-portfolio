# Creative ICT portfolio
Requires Node.js 20.19+ or 22.12+ and npm.

1. Open this folder in VS Code.
2. Run `npm install` then `npm run dev`.
3. Open the local URL shown in the terminal.
4. Edit `src/data.js` to add your name, initials, contact details, project links, images and certificate links. Place images and CV in `public/` and reference them as `/filename.png` or `/cv.pdf`.
5. Edit `src/main.jsx` for additional page content and `src/style.css` for styling.
6. Run `npm run build` to produce `dist/`. Deploy to a static host with SPA fallback (Vercel config included).

No backend or contact form service is configured. The contact page uses links when supplied. Project artwork is placeholder graphic styling, not actual screenshots. Confirm exact certificate titles before publishing.
