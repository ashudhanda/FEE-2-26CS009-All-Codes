// ======================================================================
// 3. Fetch API + List Render (10-mark favourite)
// Brio ka banaya coding template - exam me haath se likhne layak
// ======================================================================

import { useState, useEffect } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => { if (!res.ok) throw new Error("Failed"); return res.json(); })
      .then(data => setUsers(data))
      .catch(() => setError("Could not load"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  return <ul>{users.map(u => <li key={u.id}>{u.name} — {u.email}</li>)}</ul>;
}

// ------------------------------------------------------------------
// Notes:
// Teen state hamesha: data, loading, error. MCQ trap: fetch 404 par reject NAHI karta — isliye `res.ok` check zaroori hai. Empty dependency `[]` = sirf ek baar, mount par.
