// ======================================================================
// B3. Search app
// Brio ka likha solution code
// ======================================================================

const [query, setQuery] = useState("");
const [results, setResults] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
useEffect(() => {
  if (!query) return;
  const id = setTimeout(async () => {
    setLoading(true); setError("");
    try {
      const res = await axios.get(`https://api.example.com/search?q=${query}`);
      setResults(res.data);
    } catch { setError("Search failed"); }
    setLoading(false);
  }, 500);
  return () => clearTimeout(id);
}, [query]);
// JSX: loading ? "Loading..." : error ? error :
//      results.length === 0 ? "No results found" : cards map

// ------------------------------------------------------------------
// Notes:
// Debounce + teen state (data/loading/error) — yahi is question ki jaan hai.
