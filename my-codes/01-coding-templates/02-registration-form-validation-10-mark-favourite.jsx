// ======================================================================
// 2. Registration Form + Validation (10-mark favourite)
// Brio ka banaya coding template - exam me haath se likhne layak
// ======================================================================

import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", pass: "" });
  const [err, setErr] = useState("");

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (form.name.length < 3) return setErr("Name too short");
    if (!form.email.includes("@")) return setErr("Invalid email");
    if (form.pass.length < 6) return setErr("Password min 6 chars");
    setErr("Registered: " + form.name);
  };

  return (
    <form onSubmit={submit}>
      <input name="name" value={form.name} onChange={change} placeholder="Name" />
      <input name="email" value={form.email} onChange={change} placeholder="Email" />
      <input name="pass" type="password" value={form.pass} onChange={change} placeholder="Password" />
      <button>Register</button>
      <p>{err}</p>
    </form>
  );
}

// ------------------------------------------------------------------
// Notes:
// Trap: `e.preventDefault()` bhoolna = page reload. Ek hi `change` handler teeno input ke liye, `name` attribute se.
