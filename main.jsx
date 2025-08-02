import React from 'react'; //Imports the React library, which is essential for building components using JSX (JavaScript XML).
import ReactDOM from 'react-dom/client'; //Imports the ReactDOM API, specifically the new createRoot API (introduced in React 18) for rendering the React application into the DOM (i.e., into the HTML).
import App from './App.jsx'; //Imports the main component App from the local file App.jsx
import './index.css';

//  This enables client-side routing in the app, allowing navigation between pages without reloading the page.

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


//render: method renders your React component tree into the root element.

// This is the entry point of the React application, where the App component is rendered into the root element of the HTML document.
// The StrictMode is a tool for highlighting potential problems in an application. It activates additional checks
