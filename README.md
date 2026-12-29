# FEE-2 (26CS009) — All Codes
Front End Engineering-II ke saare **31 React projects**, topic-wise arrange kiye hue. File ke naam se hi pata chal jata hai andar kya hai.
## 📄 Cheat Sheet

Saare topics ka short syntax ek file me: **[CHEATSHEET.md](CHEATSHEET.md)** — hooks, router, Context, RTK, fetch, validation, testing, deployment, sab.

## ⬇️ Ek click me download
**[Poora folder ZIP me download karo](https://github.com/ashudhanda/FEE-2-26CS009-All-Codes/archive/refs/heads/main.zip)**
Ya upar green **Code** button → **Download ZIP**. Download ke baad unzip karke poora folder VS Code me kholo — sab kuch andar milega.
## 📦 npm se ek command me

```bash
npx fee2
```

Install karne ki bhi zaroorat nahi — ye command `fee2-codes` folder bana degi jisme saare codes honge. Phir us folder ko VS Code me kholo. Package sirf **83 KB** download hota hai.

```bash
npx fee2 list      # saare 31 codes ki list
npx fee2 05        # number se code dekho (05 = counter)
npx fee2 counter   # naam se code dekho
npm install -g fee2  # hamesha ke liye install karna ho to
```

## Structure
```
FEE-2-26CS009-All-Codes/
├── code/        ← padhne ke liye: har project ek hi file me, naam me topic
│   ├── 01-components-and-props/
│   ├── 02-state-and-hooks/
│   └── ... (09-testing tak)
├── projects/    ← chalane ke liye: har project pura Vite app
│   ├── 01-components-and-props/appfirst/
│   └── ...
└── my-codes/    ← Brio ke banaye code: 10 coding templates + 30 solutions
```
**Code padhna hai** to `code/` me jao, file par click karo — poora project ek file me khul jayega.
**Project chalana hai** to `projects/` me us project ki directory me:

```bash
npm install
npm run dev
```
## My Codes

Class repo ke alawa jo code maine khud banaya tha, woh [`my-codes/`](my-codes) me hai: **10 coding templates** (to-do, form validation, fetch API, Context cart, custom hook, Router, testing, memo/lazy) aur **30 solution codes** (A1–A18 topic-wise, B1–B12 mixed 10-mark style).

## Saare codes, topic-wise

### 01-components-and-props
- [01-appfirst-first-component-and-props.jsx](code/01-components-and-props/01-appfirst-first-component-and-props.jsx) — Components, props, Button component
- [02-cardui-product-card-props-and-map.jsx](code/01-components-and-props/02-cardui-product-card-props-and-map.jsx) — Card UI, props, list rendering with map
- [03-shopingapp-shopping-layout-components.jsx](code/01-components-and-props/03-shopingapp-shopping-layout-components.jsx) — Header, Navbar, Aside, Card, CardList, Footer components
- [04-classcomponent-class-component-state.jsx](code/01-components-and-props/04-classcomponent-class-component-state.jsx) — Class component, state, lifecycle

### 02-state-and-hooks
- [05-counter-useState-counter.jsx](code/02-state-and-hooks/05-counter-useState-counter.jsx) — useState counter
- [06-liftingstate-lifting-state-up.jsx](code/02-state-and-hooks/06-liftingstate-lifting-state-up.jsx) — Lifting state up, child to parent
- [07-reacthooks-useRef-useMemo-useCallback.jsx](code/02-state-and-hooks/07-reacthooks-useRef-useMemo-useCallback.jsx) — useRef, useMemo, useCallback
- [08-useEffect-useEffect-fetch-localstorage.jsx](code/02-state-and-hooks/08-useEffect-useEffect-fetch-localstorage.jsx) — useEffect, fetch, localStorage, cleanup, dependency array
- [09-customhook-custom-hooks-useCounter-useFetch-useInput.jsx](code/02-state-and-hooks/09-customhook-custom-hooks-useCounter-useFetch-useInput.jsx) — Custom hooks: useCounter, useFetch, useInput

### 03-forms-and-validation
- [10-formsubmit-controlled-form-submit.jsx](code/03-forms-and-validation/10-formsubmit-controlled-form-submit.jsx) — Controlled form submit
- [11-loginform-login-form-state.jsx](code/03-forms-and-validation/11-loginform-login-form-state.jsx) — Login form with state
- [12-validation-form-validation-errors.jsx](code/03-forms-and-validation/12-validation-form-validation-errors.jsx) — Form validation with error messages
- [13-reusableinput-reusable-input-component.jsx](code/03-forms-and-validation/13-reusableinput-reusable-input-component.jsx) — Reusable InputField component with props

### 04-ui-patterns
- [14-modal-modal-open-close.jsx](code/04-ui-patterns/14-modal-modal-open-close.jsx) — Modal open/close, conditional rendering
- [15-tab-tabs-active-state.jsx](code/04-ui-patterns/15-tab-tabs-active-state.jsx) — Tabs UI with active state
- [16-toastnotification-toast-notifications.jsx](code/04-ui-patterns/16-toastnotification-toast-notifications.jsx) — Toast notifications

### 05-lists-search-and-filter
- [17-filterproducts-search-filter-sort-products.jsx](code/05-lists-search-and-filter/17-filterproducts-search-filter-sort-products.jsx) — Search, filter and sort products
- [18-debouncing-debounce-search-input.jsx](code/05-lists-search-and-filter/18-debouncing-debounce-search-input.jsx) — Debouncing search with setTimeout cleanup
- [19-paginations-pagination-axios-api.jsx](code/05-lists-search-and-filter/19-paginations-pagination-axios-api.jsx) — Pagination with axios API data
- [20-infinitescroll-infinite-scroll-intersection-observer.jsx](code/05-lists-search-and-filter/20-infinitescroll-infinite-scroll-intersection-observer.jsx) — Infinite scroll, IntersectionObserver, axios

### 06-api-and-fetch
- [21-githubviewer-fetch-api-github-viewer.jsx](code/06-api-and-fetch/21-githubviewer-fetch-api-github-viewer.jsx) — Fetch API, loading and error states

### 07-routing
- [22-dynamicrouting-dynamic-routing-useParams.jsx](code/07-routing/22-dynamicrouting-dynamic-routing-useParams.jsx) — React Router, dynamic route, useParams
- [23-portfolioc-portfolio-routing-useNavigate.jsx](code/07-routing/23-portfolioc-portfolio-routing-useNavigate.jsx) — Portfolio routes, useNavigate, login page
- [24-portalstudent-student-portal-protected-route.jsx](code/07-routing/24-portalstudent-student-portal-protected-route.jsx) — Protected route, localStorage login, 404 page

### 08-context-redux-and-rtk
- [25-contextapireact-context-api-useContext.jsx](code/08-context-redux-and-rtk/25-contextapireact-context-api-useContext.jsx) — Context API, createContext, useContext
- [26-cart-cart-without-redux-useState.jsx](code/08-context-redux-and-rtk/26-cart-cart-without-redux-useState.jsx) — Cart with plain useState, no Redux
- [27-reduxdemo-plain-redux-store-reducer.jsx](code/08-context-redux-and-rtk/27-reduxdemo-plain-redux-store-reducer.jsx) — Plain Redux store and reducer
- [28-rtkdemo-redux-toolkit-createSlice-counter.jsx](code/08-context-redux-and-rtk/28-rtkdemo-redux-toolkit-createSlice-counter.jsx) — Redux Toolkit createSlice counter
- [29-asyncfetch-rtk-createAsyncThunk-fetch.jsx](code/08-context-redux-and-rtk/29-asyncfetch-rtk-createAsyncThunk-fetch.jsx) — RTK createAsyncThunk, pending/fulfilled/rejected
- [30-cartrtk-cart-with-redux-toolkit.jsx](code/08-context-redux-and-rtk/30-cartrtk-cart-with-redux-toolkit.jsx) — Full cart with RTK slices and async fetch

### 09-testing
- [31-vitestlibrary-vitest-react-testing-library.jsx](code/09-testing/31-vitestlibrary-vitest-react-testing-library.jsx) — Vitest and React Testing Library test

## Note
- Original projects `devops-cloud-web/FEE-II-26cs009-` se liye gaye hain, code change nahi kiya — sirf arrange kiya hai.
- `appfirst` ke Header.jsx/Footer.jsx original me empty hain.
- Questions is repo me nahi hain, sirf code hai.
