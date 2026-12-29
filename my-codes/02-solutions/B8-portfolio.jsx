// ======================================================================
// B8. Portfolio
// Brio ka likha solution code
// ======================================================================

const Projects = lazy(() => import("./pages/Projects"));
<Route path="projects" element={
  <Suspense fallback={<p>Loading...</p>}><Projects /></Suspense>} />

// ------------------------------------------------------------------
// Notes:
// A1 semantic/responsive + A9 routing + A12 contact validation + A17 lazy Projects page:
