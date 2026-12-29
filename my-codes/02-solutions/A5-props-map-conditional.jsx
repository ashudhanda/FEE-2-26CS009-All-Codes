// ======================================================================
// A5. Props + map + conditional
// Brio ka likha solution code
// ======================================================================

function ProductCard({ name, price, inStock }) {
  return (
    <div>
      <h3>{name}</h3>
      {inStock ? <p>₹{price}</p> : <p style={{ color: "red" }}>Out of Stock</p>}
    </div>
  );
}
export default function App() {
  const products = [
    { id: 1, name: "Shoes", price: 999, inStock: true },
    { id: 2, name: "Watch", price: 1999, inStock: false },
  ];
  return products.map(p => <ProductCard key={p.id} {...p} />);
}

// ------------------------------------------------------------------
// Notes:
// `key` hamesha unique id, index nahi. Props read-only hote hain.
