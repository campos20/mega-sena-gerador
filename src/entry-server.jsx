/* eslint-disable react-refresh/only-export-components -- never runs in the browser */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { App } from "./App";

export { PAGES, SITE_URL } from "./seo";

// Used only at build time, by scripts/prerender.js
export const render = (path) => {
  const base = import.meta.env.BASE_URL;
  return renderToString(
    <StaticRouter basename={base} location={base + path}>
      <App />
    </StaticRouter>
  );
};
