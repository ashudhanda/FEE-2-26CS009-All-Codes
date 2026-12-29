// ======================================================================
// A7. Custom hook + lifting state
// Brio ka likha solution code
// ======================================================================

function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  return {
    count,
    increment: () => setCount(c => c + 1),
    decrement: () => setCount(c => c - 1),
    reset: () => setCount(initial),
  };
}

// Lifting state: state parent me, dono bachcho ko props
function Parent() {
  const [text, setText] = useState("");
  return <>
    <InputBox value={text} onChange={setText} />
    <Preview text={text} />
  </>;
}
const InputBox = ({ value, onChange }) =>
  <input value={value} onChange={e => onChange(e.target.value)} />;
const Preview = ({ text }) => <p>{text}</p>;

// ------------------------------------------------------------------
// Notes:
// Custom hook `use` se shuru hota hai aur dusre hooks bulata hai. Logic reuse hota hai, UI nahi.
