// ======================================================================
// A18. Env + deploy 404 + debug
// Brio ka likha solution code
// ======================================================================

// (a) Vite env — VITE_ prefix zaroori, warna browser ko nahi milega
const API = import.meta.env.VITE_API_URL;

// (c) Key fix
{items.map(item => <p key={item.id}>{item.name}</p>)}
// useEffect loop fix — dependency array do
useEffect(() => { fetchData(); }, []); // sirf mount par

// ------------------------------------------------------------------
// Notes:
// (b) Refresh par 404 isliye: server `/dashboard` naam ki file dhoondta hai, hai nahi — SPA me ek hi `index.html` hai. Fix: rewrite rule, saare routes `index.html` par bhejo (Vercel `vercel.json` rewrites / Netlify `_redirects`: `/* /index.html 200`).
//
// ---
// # PART B SOLUTIONS (core code — exam me iske aas-paas JSX pura likhna)
