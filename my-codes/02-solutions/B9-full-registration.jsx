// ======================================================================
// B9. Full registration
// Brio ka likha solution code
// ======================================================================

const [submitting, setSubmitting] = useState(false);
const [success, setSuccess] = useState(false);
// submit valid ho to: setSubmitting(true);
// setTimeout(() => { setSubmitting(false); setSuccess(true); }, 1000);
// button disabled={submitting}, success par modal A13(a)

// ------------------------------------------------------------------
// Notes:
// A12 form + confirm password check (`form.pass !== form.confirm`) + city `<select>` controlled + submitting state:
