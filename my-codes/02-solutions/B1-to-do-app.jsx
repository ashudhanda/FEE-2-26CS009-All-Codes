// ======================================================================
// B1. To-Do App
// Brio ka likha solution code
// ======================================================================

const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem("tasks")) || []);
const [text, setText] = useState("");
const [filter, setFilter] = useState("all");
useEffect(() => { localStorage.setItem("tasks", JSON.stringify(tasks)); }, [tasks]);

const add = () => {
  if (!text.trim()) return;
  setTasks([...tasks, { id: Date.now(), text, done: false }]);
  setText("");
};
const toggle = id => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
const remove = id => setTasks(tasks.filter(t => t.id !== id));
const shown = tasks.filter(t =>
  filter === "all" ? true : filter === "done" ? t.done : !t.done);

// ------------------------------------------------------------------
// Notes:
// State plan: `tasks`, `text`, `filter`. localStorage `useEffect` se sync.
//
// Yaad rakho: add = spread, toggle = map, delete = filter, filter tab = derive.
