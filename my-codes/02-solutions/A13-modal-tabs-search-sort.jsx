// ======================================================================
// A13. Modal + tabs + search/sort
// Brio ka likha solution code
// ======================================================================

// (a) Modal
const [open, setOpen] = useState(false);
<button onClick={() => setOpen(true)}>Open</button>
{open && (
  <div className="backdrop" onClick={() => setOpen(false)}>
    <div className="modal" onClick={e => e.stopPropagation()}>
      <p>Hello</p>
      <button onClick={() => setOpen(false)}>Close</button>
    </div>
  </div>
)}

// (b) Tabs
const [tab, setTab] = useState("desc");
{["desc", "reviews", "specs"].map(t =>
  <button key={t} onClick={() => setTab(t)}>{t}</button>)}
{tab === "desc" && <p>Description...</p>}
{tab === "reviews" && <p>Reviews...</p>}

// (c) Search + sort — derive karo, alag state nahi
const [query, setQuery] = useState("");
const [sort, setSort] = useState("low");
const shown = products
  .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
  .sort((a, b) => sort === "low" ? a.price - b.price : b.price - a.price);

// ------------------------------------------------------------------
// Notes:
// Modal ke andar click par band na ho — `stopPropagation`. Filtered list state me mat rakho, render par derive karo.
