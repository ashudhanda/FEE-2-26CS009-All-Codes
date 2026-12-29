// ======================================================================
// B11. Tested cart
// Brio ka likha solution code
// ======================================================================

const CartItem = memo(({ item, onRemove }) => (
  <p>{item.name} ₹{item.price}
     <button onClick={() => onRemove(item.id)}>Remove</button></p>
));
// Test:
test("adds item and updates total", () => {
  render(<Cart />);
  expect(screen.getByText("Cart is empty")).toBeInTheDocument();
  fireEvent.click(screen.getByText("Add Shoes"));
  expect(screen.getByText(/Total: ₹999/)).toBeInTheDocument();
});

// ------------------------------------------------------------------
// Notes:
// Optimization line: `memo` se item row tabhi re-render hota hai jab uske props badlein.
