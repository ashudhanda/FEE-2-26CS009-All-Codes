// ======================================================================
// A1. Semantic + Flexbox + media query
// Brio ka likha solution code
// ======================================================================

<header><nav><a href="#">Home</a> <a href="#">About</a></nav></header>
<main>
  <section class="cards">
    <article class="card"><h2>Fast</h2><p>...</p></article>
    <article class="card"><h2>Secure</h2><p>...</p></article>
    <article class="card"><h2>Cheap</h2><p>...</p></article>
  </section>
</main>
<footer>© 2026</footer>
<style>
  .cards { display: flex; gap: 16px; }
  .card { flex: 1; padding: 16px; border: 1px solid #ccc; }
  @media (max-width: 600px) { .cards { flex-direction: column; } }
</style>

// ------------------------------------------------------------------
// Notes:
// Yaad rakho: semantic tag = matlab wala tag (`header`, `main`, `footer`), `div` nahi. Mobile-first matlab pehle chhoti screen ki CSS, phir `min-width` se badi.
