import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App.jsx";

const base = import.meta.env.BASE_URL;

if (window.location.hash.startsWith("#/about")) {
  // Links from when the site used "#/about"
  window.location.replace(`${base}about/`);
} else {
  const root = document.getElementById("root");
  const app = (
    <React.StrictMode>
      <BrowserRouter basename={base}>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );

  // The build already fills in the HTML. In development it is empty.
  if (root.firstElementChild) {
    ReactDOM.hydrateRoot(root, app);
  } else {
    ReactDOM.createRoot(root).render(app);
  }
}
