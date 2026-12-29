// ======================================================================
// 6. Custom Hook (5-mark / L31–36)
// Brio ka banaya coding template - exam me haath se likhne layak
// ======================================================================

import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(url).then(r => r.json()).then(d => {
      setData(d); setLoading(false);
    });
  }, [url]);
  return { data, loading };
}
// Use: const { data, loading } = useFetch("https://api.example.com/items");

// ------------------------------------------------------------------
// Notes:
// Custom hook = `use` se shuru hone wala function jo dusre hooks bulata hai. Logic reuse, UI nahi.
