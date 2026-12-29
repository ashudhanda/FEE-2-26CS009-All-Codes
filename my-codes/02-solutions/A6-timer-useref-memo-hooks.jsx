// ======================================================================
// A6. Timer + useRef + memo hooks
// Brio ka likha solution code
// ======================================================================

import { useState, useEffect, useRef } from "react";
export default function App() {
  const [sec, setSec] = useState(0);
  const inputRef = useRef(null);
  useEffect(() => {
    const id = setInterval(() => setSec(s => s + 1), 1000);
    inputRef.current.focus();
    return () => clearInterval(id); // cleanup
  }, []);
  return <div><p>{sec}s</p><input ref={inputRef} /></div>;
}

// ------------------------------------------------------------------
// Notes:
// (c) `useMemo` = mehenga **calculation ka result** cache. `useCallback` = **function** cache. Cleanup na likho to interval chalta rahega — memory leak, MCQ trap.
