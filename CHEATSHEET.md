# FEE-2 (26CS009) — Cheat Sheet

Har topic ka short syntax, ek jagah. Exam se pehle sirf ye padh lo.
Pura code chahiye to [`code/`](code) me topic-wise files hain, chalana hai to [`projects/`](projects).

**Golden rule:** jo badlega, wahi `useState`. Baaki sab usi se derive karo.
Add = spread `[...arr, x]` · Update = `map` · Delete = `filter` · Search = `filter + includes`

---

## 1. HTML5 + CSS (L1–6)

```html
<header><nav><a href="#">Home</a></nav></header>
<main><section><article>...</article></section></main>
<footer>© 2026</footer>
```
Semantic tag = matlab wala tag. `div` ki jagah `header/main/footer/article`.

```css
.cards { display: flex; gap: 16px; }          /* Flexbox: ek row */
.grid  { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 600px) { .cards { flex-direction: column; } }  /* mobile */
```
Box Model = content → padding → border → margin.

## 2. JavaScript + ES6+ (L7–18)

```js
const a = [1, 2, 3];
a.map(x => x * 2);              // badlo      -> [2,4,6]
a.filter(x => x > 1);           // chhano     -> [2,3]
a.reduce((sum, x) => sum + x, 0); // ek value -> 6
a.find(x => x === 2);           // pehla match

const { name, city } = user;    // destructuring
const copy = { ...user, city: "Kaithal" };  // spread copy, original safe
const [first, ...rest] = a;     // rest
const greet = (n = "Guest") => `Hello ${n}`;  // arrow + default + template

localStorage.setItem("k", JSON.stringify(obj));  // save (sirf string)
JSON.parse(localStorage.getItem("k"));           // wapas object
```
`let` badal sakta hai, `const` nahi. `var` purana hai, use mat karo.

## 3. Fetch / async (L13–18, L67–72)

```js
async function load() {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed");   // 404 par fetch reject NAHI karta
    const data = await res.json();
    setData(data);
  } catch { setError("Could not load"); }
  finally { setLoading(false); }
}
// axios: const res = await axios.get(url); setData(res.data);
// POST:  await fetch(url, { method: "POST",
//          headers: { "Content-Type": "application/json" },
//          body: JSON.stringify(obj) });
// DELETE: await fetch(url + "/" + id, { method: "DELETE" });
```
Teen state hamesha: **data, loading, error**.

## 4. Component + Props (L25–30)

```jsx
function Card({ name, price }) {          // props destructure
  return <div><h3>{name}</h3><p>₹{price}</p></div>;
}
export default function App() {
  return products.map(p => <Card key={p.id} name={p.name} price={p.price} />);
}
```
Component ka naam **Capital** se. Props read-only. `key` hamesha unique id, index nahi.
JSX me `class` nahi, `className`. Ek hi parent element return karo (`<>...</>` fragment).

Conditional: `{isLoggedIn ? <Home/> : <Login/>}` · `{error && <p>{error}</p>}`

## 5. useState (L31–36)

```jsx
const [count, setCount] = useState(0);
setCount(count + 1);            // normal
setCount(c => c + 1);           // purani value par based ho to ye wala
const [form, setForm] = useState({ name: "", email: "" });
setForm({ ...form, name: "Ashu" });   // object: spread karke badlo
```
State kabhi direct mutate nahi: `arr.push()` ❌, `setArr([...arr, x])` ✅

## 6. useEffect (L31–36)

```jsx
useEffect(() => { load(); }, []);            // [] = sirf mount par ek baar
useEffect(() => { load(id); }, [id]);        // id badle tab chalega
useEffect(() => {                            // cleanup wala
  const t = setInterval(() => setSec(s => s + 1), 1000);
  return () => clearInterval(t);
}, []);
```
Dependency array bhoole = har render par chalega = infinite loop trap.

## 7. useRef / useMemo / useCallback (L31–36)

```jsx
const inputRef = useRef(null);
<input ref={inputRef} />  // inputRef.current.focus()
const total = useMemo(() => items.reduce(...), [items]);  // calculation cache
const handle = useCallback(() => {...}, []);              // function cache
```
`useMemo` = value cache · `useCallback` = function cache. (MCQ trap)

## 8. Custom Hook + Lifting State (L31–36)

```jsx
function useCounter(start = 0) {
  const [count, setCount] = useState(start);
  return { count, inc: () => setCount(c => c + 1) };
}
const { count, inc } = useCounter();
```
Custom hook `use` se shuru, dusre hooks bulata hai. Logic reuse, UI nahi.
Lifting state: state parent me rakho, dono bachcho ko props se do.

## 9. Forms + Validation (L19–24, L55–60)

```jsx
const [form, setForm] = useState({ name: "", email: "", pass: "" });
const [err, setErr] = useState("");
const change = e => setForm({ ...form, [e.target.name]: e.target.value });
const submit = e => {
  e.preventDefault();                        // page reload roko
  if (form.name.length < 3) return setErr("Name too short");
  if (!form.email.includes("@")) return setErr("Invalid email");
  if (form.pass.length < 6) return setErr("Password min 6");
  setErr("Done");
};
<form onSubmit={submit}>
  <input name="name" value={form.name} onChange={change} />
  <button>Submit</button><p>{err}</p>
</form>
```
Controlled input = `value` + `onChange` dono. Ek handler, `name` se field pehchano.
Reusable input: `const InputField = ({ label, error, ...props }) => (...)`

## 10. React Router (L37–48)

```jsx
import { BrowserRouter, Routes, Route, Link, NavLink, Outlet,
         useParams, useNavigate, Navigate } from "react-router-dom";

<BrowserRouter>
  <NavLink to="/">Home</NavLink>          {/* NavLink = active state milta hai */}
  <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/product/:id" element={<Detail/>} />   {/* dynamic */}
    <Route path="/dashboard" element={<Protected><Dash/></Protected>} />
    <Route path="*" element={<h1>404</h1>} />           {/* sabse aakhir me */}
  </Routes>
</BrowserRouter>

const { id } = useParams();        // URL se :id
const navigate = useNavigate();    // navigate("/login")
const Protected = ({ children }) =>
  localStorage.getItem("token") ? children : <Navigate to="/login" />;
// Layout: parent Route me <Navbar/> + <Outlet/> (child page waha render hota hai)
```

## 11. Context API (L49–54)

```jsx
const CartContext = createContext();
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const add = item => setCart([...cart, item]);
  return <CartContext.Provider value={{ cart, add }}>{children}</CartContext.Provider>;
}
const { cart, add } = useContext(CartContext);   // kahin bhi, bina prop drilling
// App wrap: <CartProvider><App/></CartProvider>
```

## 12. Redux Toolkit (L49–54)

```js
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: { increment: state => { state.value += 1; } },  // RTK me direct badal sakte ho
});
export const { increment } = counterSlice.actions;
export const store = configureStore({ reducer: { counter: counterSlice.reducer } });

// Async:
export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const res = await fetch(url); return res.json();
});
// extraReducers me teen case: pending (loading) / fulfilled (data) / rejected (error)

// Component me:
const dispatch = useDispatch();
const value = useSelector(s => s.counter.value);
dispatch(increment());
```
Plain Redux me reducer pure hota hai, state mutate nahi karte. RTK me Immer hai, isliye direct chal jata hai.

## 13. Modal / Tabs / Toast (L61–66)

```jsx
const [open, setOpen] = useState(false);
{open && <div className="backdrop" onClick={() => setOpen(false)}>
  <div onClick={e => e.stopPropagation()}>   {/* andar click = band nahi */}
    <button onClick={() => setOpen(false)}>Close</button>
  </div></div>}

const [tab, setTab] = useState("desc");
{tab === "desc" && <p>Description</p>}
```

## 14. Search / Filter / Sort (L61–66)

```jsx
const [query, setQuery] = useState("");
const shown = items
  .filter(i => i.name.toLowerCase().includes(query.toLowerCase()))
  .sort((a, b) => a.price - b.price);      // low->high; ulta = b.price - a.price
```
Filtered list alag state me mat rakho — render par derive karo.

## 15. Debounce / Pagination / Infinite Scroll (L67–72)

```jsx
// Debounce: rukne ke 500ms baad search
useEffect(() => {
  const t = setTimeout(() => setDebounced(query), 500);
  return () => clearTimeout(t);            // cleanup = purana timer cancel
}, [query]);

// Pagination: 10 per page
const pageItems = items.slice((page - 1) * 10, page * 10);

// Infinite scroll: aakhiri item dikhe to aur load karo
const lastRef = useRef(null);
useEffect(() => {
  const ob = new IntersectionObserver(e => { if (e[0].isIntersecting) loadMore(); });
  if (lastRef.current) ob.observe(lastRef.current);
  return () => ob.disconnect();
}, [items]);
```

## 16. Testing — Jest + RTL (L73–78)

```jsx
import { render, screen, fireEvent } from "@testing-library/react";
test("increments", () => {
  render(<Counter/>);
  fireEvent.click(screen.getByText("Increment"));
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});
```
`render` chalao · `screen.getByText` dhoondo · `fireEvent` user action · `expect` check.
Unit = ek function/component · Integration = kai hisse saath · UI = user ki nazar se.

## 17. Performance (L73–84)

```jsx
const Chart = memo(function Chart({ data }) { return <div>{data.length}</div>; });
const Dashboard = lazy(() => import("./Dashboard"));
<Suspense fallback={<p>Loading...</p>}><Dashboard/></Suspense>
```
`memo` = props na badle to re-render skip. Props har baar naya object bane to memo fail — parent me `useMemo`/`useCallback`.
Lazy + Suspense = code splitting, page ka code tab load ho jab page khule.

## 18. Deployment (L79–90)

```bash
npm run build        # dist/ directory banti hai, wahi deploy hoti hai
```
```js
const API = import.meta.env.VITE_API_URL;   // Vite me VITE_ prefix zaroori
```
- `.env` GitHub par kabhi push nahi; Vercel/Netlify dashboard me set karo.
- Deploy par refresh 404: server file dhoondta hai, SPA me ek hi `index.html` hai.
  Fix: rewrite rule — saare routes `index.html` par (Netlify `_redirects`: `/* /index.html 200`).
- Dev = hot reload + source maps · Production = minified + optimized.

---

## Ek nazar me saare traps

| Trap | Sahi baat |
|---|---|
| fetch 404 | reject nahi karta, `res.ok` check karo |
| useEffect bina `[]` | har render chalega, loop ban sakta hai |
| `key={index}` | unique id use karo |
| state mutate | `push` ❌ spread/map/filter ✅ |
| props badalna | props read-only hain |
| `class` in JSX | `className` |
| form submit reload | `e.preventDefault()` |
| useMemo vs useCallback | value cache vs function cache |
| Link vs NavLink | NavLink active state deta hai |
| env variable | `VITE_` prefix bina browser ko nahi milega |
| filtered list state me | render par derive karo |
| localStorage object | `JSON.stringify` / `JSON.parse` |
