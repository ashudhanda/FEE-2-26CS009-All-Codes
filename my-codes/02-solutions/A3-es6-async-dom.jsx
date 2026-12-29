// ======================================================================
// A3. ES6+ / async / DOM
// Brio ka likha solution code
// ======================================================================

// (a) spread copy, original safe
const updated = { ...user, city: "Kaithal" };
const { name, city } = updated; // destructuring

// (b) async fetch
async function loadUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Failed");
    const data = await res.json();
    data.forEach(u => console.log(u.name));
  } catch (e) { console.log("Error:", e.message); }
}

// (c) DOM + localStorage
const list = [];
btn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = input.value;
  ul.appendChild(li);
  list.push(input.value);
  localStorage.setItem("tasks", JSON.stringify(list));
});

// ------------------------------------------------------------------
// Notes:
// Trap: `fetch` 404 par reject nahi karta — `res.ok` check zaroori. localStorage sirf string rakhta hai, isliye `JSON.stringify` / `JSON.parse`.
