# 10. Deployment checklist (L79–84, 40% block — MCQ + viva)

- Build: `npm run build` → `dist` directory banti hai, wahi deploy hoti hai.
- Env variable Vite me `VITE_` prefix se: `import.meta.env.VITE_API_URL`. Bina prefix browser ko nahi milega.
- `.env` kabhi GitHub par push nahi karte; Vercel/Netlify dashboard me alag se set karte hain.
- SPA routing deploy par: refresh par 404 aaye to rewrite/redirect rule chahiye (saare route index.html par).
- Dev vs production: dev me hot reload + source maps, production build minified + optimized.

---
