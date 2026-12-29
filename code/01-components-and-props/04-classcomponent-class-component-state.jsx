// ======================================================================
// 04. classcomponent — Class component, state, lifecycle
// FEE-2 (26CS009) | Category: 01-components-and-props
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/01-components-and-props/classcomponent me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------

//React lifecycle is the sequence of stages a React component goes through during its lifetime, from creation to removal from the DOM.
// In a class component, the lifecycle has 3 main phases:

// Mounting → Component is created and added to the DOM.     componentDidMount()
// Updating → Component is re-rendered when its state or props change.     componentDidUpdate()
// Unmounting → Component is removed from the DOM.   componentWillUnmount()


import React from "react";

class App extends React.Component {
  constructor() {
    super();

    this.state = {
      count: 0
    };

    this.increase = this.increase.bind(this);
  }

  increase() {
    this.setState({
      count: this.state.count + 1
    });
  }

  componentDidMount() {
    console.log("Mounting phase");
  }

  componentDidUpdate(prevProps, prevState) {
    console.log("Updating");
  }

  componentWillUnmount() {
    console.log("Unmounting");
  }

  render() {
    return (
      <>
        <h1>{this.state.count}</h1>

        <button onClick={this.increase}>+</button>
      </>
    );
  }
}

export default App;


// ----------------------------------------------------------------------
// FILE: src/main.jsx
// ----------------------------------------------------------------------

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
