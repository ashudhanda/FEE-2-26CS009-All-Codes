// ======================================================================
// 8. Testing — Jest + React Testing Library (L73–78, 40% wale block se)
// Brio ka banaya coding template - exam me haath se likhne layak
// ======================================================================

import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

test("counter increments on click", () => {
  render(<Counter />);
  fireEvent.click(screen.getByText("Increment"));
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});

// ------------------------------------------------------------------
// Notes:
// Teen shabd yaad karo: `render` (component chalao), `screen.getByText` (dhoondo), `fireEvent` (user jaisa action), `expect` (check). RTL user ki nazar se test karta hai, implementation se nahi — ye MCQ line hai.
