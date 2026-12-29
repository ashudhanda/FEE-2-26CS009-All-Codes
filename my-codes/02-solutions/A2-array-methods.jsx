// ======================================================================
// A2. Array methods
// Brio ka likha solution code
// ======================================================================

const passed = students.filter(s => s.marks >= 50).map(s => s.name);
const average = students.reduce((sum, s) => sum + s.marks, 0) / students.length;
const topper = students.reduce((a, b) => a.marks > b.marks ? a : b).name;

// ------------------------------------------------------------------
// Notes:
// Teen shabd: `filter` = chhano, `map` = badlo, `reduce` = ek value banao.
