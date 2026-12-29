// ======================================================================
// A17. memo + lazy
// Brio ka likha solution code
// ======================================================================

import { memo, lazy, Suspense } from "react";
const Chart = memo(function Chart({ data }) {
  return <div>{data.length} points</div>;
});
const Dashboard = lazy(() => import("./Dashboard"));
// <Suspense fallback={<p>Loading...</p>}><Dashboard /></Suspense>

// ------------------------------------------------------------------
// Notes:
// `memo` tab fail hota hai jab props har render par naye object/function banein — tab parent me `useMemo`/`useCallback` chahiye. Code splitting = bundle todna, page ka code tab load ho jab page khule.
