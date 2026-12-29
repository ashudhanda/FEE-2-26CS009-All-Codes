// ======================================================================
// A15. Infinite scroll + CRUD
// Brio ka likha solution code
// ======================================================================

// (a) IntersectionObserver
const lastRef = useRef(null);
useEffect(() => {
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) loadMore();
  });
  if (lastRef.current) observer.observe(lastRef.current);
  return () => observer.disconnect();
}, [items]);
// Aakhiri item par ref={lastRef} lagao

// (b) CRUD
await fetch(url);                                   // GET
await fetch(url, { method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "New" }) });        // POST
await fetch(url + "/" + id, { method: "DELETE" }); // DELETE

