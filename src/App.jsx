import { useEffect } from "react";

import { Link, Route, Routes, useLocation } from "react-router-dom";

import { AboutPage } from "../src/pages/AboutPage";
import { HomePage } from "../src/pages/HomePage";
import { findPage } from "./seo";

import "bootstrap/dist/css/bootstrap.min.css";

export const App = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = findPage(pathname);
    if (page) {
      document.title = page.title;
    }
  }, [pathname]);

  return (
    <>
      <div>
        <nav className="navbar navbar-expand navbar-dark bg-dark">
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mr-auto">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Início
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about/" className="nav-link">
                  Sobre
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </>
  );
};
