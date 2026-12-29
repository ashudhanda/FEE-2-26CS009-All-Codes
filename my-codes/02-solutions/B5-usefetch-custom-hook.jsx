// ======================================================================
// B5. useFetch custom hook
// Brio ka likha solution code
// ======================================================================

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!url) return;
    setLoading(true);
    fetch(url)
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setData)
      .catch(() => setError("City not found"))
      .finally(() => setLoading(false));
  }, [url]);
  return { data, loading, error };
}
// Parent: const [city, setCity] = useState("");
// const { data, loading, error } = useFetch(city && `https://api.weather.com/${city}`);

