// ======================================================================
// B12. Deploy-ready
// Brio ka likha solution code
// ======================================================================

const API = import.meta.env.VITE_API_URL; // .env me VITE_API_URL=https://...

// ------------------------------------------------------------------
// Notes:
// - Build: `npm run build` → `dist` directory deploy hoti hai.
// - Env variables Vercel/Netlify dashboard me set karo, `.env` GitHub par kabhi push nahi.
// - Routes lazy (A17), API ke teen state (B3), keys unique id, `useEffect` dependency array sahi.
// - SPA refresh 404 fix: rewrite saare routes ko `index.html` par (A18).
