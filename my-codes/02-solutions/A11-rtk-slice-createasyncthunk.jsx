// ======================================================================
// A11. RTK slice + createAsyncThunk
// Brio ka likha solution code
// ======================================================================

import { createSlice, createAsyncThunk, configureStore } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  return res.json();
});

const productSlice = createSlice({
  name: "products",
  initialState: { items: [], loading: false, error: "" },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => { state.loading = true; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false; state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, state => {
        state.loading = false; state.error = "Failed to load";
      });
  },
});
export const store = configureStore({ reducer: { products: productSlice.reducer } });

// Component me:
// const dispatch = useDispatch();
// const { items, loading, error } = useSelector(s => s.products);
// useEffect(() => { dispatch(fetchProducts()); }, []);

// ------------------------------------------------------------------
// Notes:
// Teen state hamesha: `pending / fulfilled / rejected`. RTK me state direct badal sakte ho (Immer andar hai) — plain Redux me nahi.
