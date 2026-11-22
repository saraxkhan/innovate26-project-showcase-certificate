# INNOVATE 2026 – Project Demonstration Showcase Acknowledgement

Independent React + TypeScript + Vite + Tailwind CSS v4 project. No backend, no database.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run typecheck # optional TypeScript check
npm run preview
```

Commit the generated `package-lock.json` too (it makes Vercel installs reproducible).

## GitHub
```bash
git init && git add . && git commit -m "Project Demonstration Showcase acknowledgement page"
git branch -M main
git remote add origin https://github.com/<you>/<new-repo>.git
git push -u origin main
```

## Vercel
Import the new repo. Vercel detects Vite automatically (Build: `npm run build`, Output: `dist`). Click Deploy.

## QR code
Encode the root URL, e.g. `https://<your-project>.vercel.app/` (or your custom domain). Use a static QR code and test it on a phone before printing.
