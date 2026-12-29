// ======================================================================
// A14. Pagination + debounce
// Brio ka likha solution code
// ======================================================================

import axios from "axios";
const [posts, setPosts] = useState([]);
const [page, setPage] = useState(1);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
useEffect(() => {
  axios.get("https://jsonplaceholder.typicode.com/posts")
    .then(res => setPosts(res.data))
    .catch(() => setError("Failed"))
    .finally(() => setLoading(false));
}, []);
const pagePosts = posts.slice((page - 1) * 10, page * 10);
// JSX: pagePosts map karo, Next: setPage(page + 1), Prev: setPage(page - 1)

// (b) Debounce
const [query, setQuery] = useState("");
const [debounced, setDebounced] = useState("");
useEffect(() => {
  const id = setTimeout(() => setDebounced(query), 500);
  return () => clearTimeout(id); // har naye keystroke par purana timer cancel
}, [query]);

// ------------------------------------------------------------------
// Notes:
// Debounce ka dil cleanup hai: user type karta rahe to timer reset, rukne ke 500ms baad hi search.
