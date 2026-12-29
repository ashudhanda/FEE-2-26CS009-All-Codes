// ======================================================================
// A12. Validation + reusable input
// Brio ka likha solution code
// ======================================================================

import { useState } from "react";
const InputField = ({ label, error, ...props }) => (
  <div>
    <label>{label}</label>
    <input {...props} />
    {error && <p style={{ color: "red" }}>{error}</p>}
  </div>
);
export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", pass: "" });
  const [errors, setErrors] = useState({});
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const err = {};
    if (form.name.length < 3) err.name = "Name min 3 chars";
    if (!form.email.includes("@")) err.email = "Invalid email";
    if (form.pass.length < 6) err.pass = "Password min 6 chars";
    setErrors(err);
    if (Object.keys(err).length === 0) alert("Registered " + form.name);
  };
  return (
    <form onSubmit={submit}>
      <InputField label="Name" name="name" value={form.name} onChange={change} error={errors.name} />
      <InputField label="Email" name="email" value={form.email} onChange={change} error={errors.email} />
      <InputField label="Password" name="pass" type="password" value={form.pass} onChange={change} error={errors.pass} />
      <button>Register</button>
    </form>
  );
}

// ------------------------------------------------------------------
// Notes:
// Ek `change` handler, `name` attribute se field pehchanta hai. `preventDefault` bhoole to page reload.
