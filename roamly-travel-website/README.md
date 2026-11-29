# Roamly – ReactJS Travel Website (Practical No. 14)

A responsive travel discovery website built with React, Vite, React Router DOM and CSS.

## Pages
- Home
- Destinations (with region filters)
- Packages
- About
- Contact (demo form)
- 404 page

## Requirements
- Node.js (LTS recommended)
- npm

## Run locally
1. Extract the ZIP file.
2. Open the `roamly-travel-website` folder in VS Code.
3. Open the terminal in that folder.
4. Run:

   ```bash
   npm install
   npm install react-router-dom
   npm run dev
   ```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Create a production build
```bash
npm run build
```
The production files will be created in the `dist` folder.

## Deploy on Vercel
1. Create a GitHub repository and upload the project files (do not upload `node_modules`).
2. Sign in to Vercel and choose **Add New → Project**.
3. Import your GitHub repository.
4. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
5. Deploy and copy the generated live URL.

## Important
- `node_modules` is intentionally not included in this ZIP. Run `npm install` after extracting.
- Destination photographs are loaded from Unsplash URLs, so an internet connection is needed to display them.
- The contact form is a front-end demonstration only. It does not send or store messages.
- Package prices and itineraries are sample academic-project content, not live travel offers.
- Before submitting, update your name, roll number and division in your submission details as instructed by your college.
