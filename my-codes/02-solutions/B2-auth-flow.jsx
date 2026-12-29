// ======================================================================
// B2. Auth flow
// Brio ka likha solution code
// ======================================================================

// Login submit par:
localStorage.setItem("token", "abc123");
navigate("/dashboard");
// Protected route A8 wala. Logout:
localStorage.removeItem("token"); navigate("/login");

// ------------------------------------------------------------------
// Notes:
// Registration A12 wala form + success par message state. Routes: `/register`, `/login`, `/dashboard` (protected), `*` 404.
