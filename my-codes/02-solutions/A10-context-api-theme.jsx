// ======================================================================
// A10. Context API — theme
// Brio ka likha solution code
// ======================================================================

import { createContext, useContext, useState } from "react";
const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggle = () => setTheme(t => t === "light" ? "dark" : "light");
  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
const Navbar = () => {
  const { toggle } = useContext(ThemeContext);
  return <button onClick={toggle}>Toggle Theme</button>;
};
const DeepChild = () => {
  const { theme } = useContext(ThemeContext);
  return <p>Current theme: {theme}</p>;
};
// App: <ThemeProvider><Navbar /><DeepChild /></ThemeProvider>

// ------------------------------------------------------------------
// Notes:
// Teen step: `createContext` → `Provider` upar → `useContext` kahin bhi neeche. Prop drilling khatm.
