#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const codeDir = path.join(root, "code");

function listCodeFiles() {
  const out = [];
  for (const cat of fs.readdirSync(codeDir).sort()) {
    for (const file of fs.readdirSync(path.join(codeDir, cat)).sort()) {
      out.push({ cat, file, full: path.join(codeDir, cat, file) });
    }
  }
  return out;
}

const arg = process.argv[2];

if (arg === "list" || arg === "--list" || arg === "-l") {
  console.log("FEE-2 (26CS009) — 31 codes, topic-wise:\n");
  let lastCat = "";
  for (const { cat, file } of listCodeFiles()) {
    if (cat !== lastCat) { console.log(`\n${cat}`); lastCat = cat; }
    console.log(`  ${file}`);
  }
  console.log("\nCode dekhna hai:  npx fee2 05        (number se)");
  console.log("                  npx fee2 counter   (naam se)");
  console.log("Sab download:     npx fee2           (fee2-codes folder ban jayega)");
} else if (arg && arg !== "download") {
  const q = arg.toLowerCase();
  const hit = listCodeFiles().find(({ file }) =>
    file.toLowerCase().startsWith(q.padStart(2, "0") + "-") ||
    file.toLowerCase().includes(q));
  if (!hit) {
    console.log(`"${arg}" naam ka code nahi mila. List dekho: npx fee2 list`);
    process.exit(1);
  }
  console.log(fs.readFileSync(hit.full, "utf8"));
} else {
  const dest = path.resolve(process.argv[3] || "fee2-codes");
  if (fs.existsSync(dest) && fs.readdirSync(dest).length > 0) {
    console.log(`${dest} pehle se hai aur khaali nahi hai. Dusra naam do: npx fee2 download my-folder`);
    process.exit(1);
  }
  for (const dir of ["code", "projects", "my-codes"]) {
    fs.cpSync(path.join(root, dir), path.join(dest, dir), { recursive: true });
  }
  fs.copyFileSync(path.join(root, "README.md"), path.join(dest, "README.md"));
  fs.copyFileSync(path.join(root, "CHEATSHEET.md"), path.join(dest, "CHEATSHEET.md"));
  console.log(`Ho gaya! Saare FEE-2 codes yaha aa gaye:\n  ${dest}\n`);
  console.log("VS Code me ye folder kholo:");
  console.log("  code/     -> padhne ke liye, har project ek file me, naam me topic");
  console.log("  projects/ -> chalane ke liye, har project pura Vite app");
  console.log("  my-codes/ -> Brio ke banaye templates aur solutions");
  console.log("  CHEATSHEET.md -> saare topics ka short syntax");
  console.log("\nProject chalana ho:  cd projects/<topic>/<project> && npm install && npm run dev");
}
