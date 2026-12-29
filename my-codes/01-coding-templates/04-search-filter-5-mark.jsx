// ======================================================================
// 4. Search / Filter (5-mark)
// Brio ka banaya coding template - exam me haath se likhne layak
// ======================================================================

const [query, setQuery] = useState("");
const shown = items.filter(i =>
  i.name.toLowerCase().includes(query.toLowerCase()));
// JSX: <input value={query} onChange={e => setQuery(e.target.value)} />
//      {shown.map(i => <p key={i.id}>{i.name}</p>)}

// ------------------------------------------------------------------
// Notes:
// Filtered list alag state me mat rakho — render ke time derive karo. Yahi examiner dekhna chahta hai.
