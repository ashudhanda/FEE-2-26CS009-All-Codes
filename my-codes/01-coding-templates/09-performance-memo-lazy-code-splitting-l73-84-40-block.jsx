// ======================================================================
// 9. Performance — memo, lazy, code splitting (L73–84, 40% block)
// Brio ka banaya coding template - exam me haath se likhne layak
// ======================================================================

import { memo, lazy, Suspense } from "react";

const Chart = memo(function Chart({ data }) {
  return <div>{data.length} points</div>;
});

const Dashboard = lazy(() => import("./Dashboard"));
// JSX: <Suspense fallback={<p>Loading...</p>}><Dashboard /></Suspense>

// ------------------------------------------------------------------
// Notes:
// - `memo` = props na badle to re-render skip.
// - `useMemo` = mehenga calculation cache; `useCallback` = function cache. (MCQ trap: value vs function.)
// - `lazy` + `Suspense` = code splitting, page tab load ho jab chahiye.
