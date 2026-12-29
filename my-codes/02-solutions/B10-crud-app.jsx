// ======================================================================
// B10. CRUD app
// Brio ka likha solution code
// ======================================================================

const load = async () => {
  setLoading(true);
  try { setItems((await axios.get(API)).data); }
  catch { setError("Failed"); }
  setLoading(false);
};
useEffect(() => { load(); }, []);
const addItem = async () => { await axios.post(API, { name }); load(); };
const deleteItem = async id => { await axios.delete(`${API}/${id}`); load(); };
// search/sort A13(c), pagination A14, error par Retry button onClick={load}

