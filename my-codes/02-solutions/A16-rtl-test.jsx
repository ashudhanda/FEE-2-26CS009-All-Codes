// ======================================================================
// A16. RTL test
// Brio ka likha solution code
// ======================================================================

import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

test("renders count 0", () => {
  render(<Counter />);
  expect(screen.getByText("Count: 0")).toBeInTheDocument();
});
test("increments on click", () => {
  render(<Counter />);
  fireEvent.click(screen.getByText("Increment"));
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});

// ------------------------------------------------------------------
// Notes:
// `render` chalao, `screen.getByText` dhoondo, `fireEvent` user jaisa action, `expect` check. RTL user ki nazar se test karta hai.
