// ======================================================================
// 5. Context API — Shopping Cart (10-mark / L49–54)
// Brio ka banaya coding template - exam me haath se likhne layak
// ======================================================================

import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const add = item => setCart([...cart, item]);
  return (
    <CartContext.Provider value={{ cart, add }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
// Kisi bhi child me: const { cart, add } = useCart();
// App ko wrap karo: <CartProvider><App /></CartProvider>

// ------------------------------------------------------------------
// Notes:
// Ek line me: Context = prop drilling ka ilaaj. Provider upar, useContext neeche kahin bhi.
