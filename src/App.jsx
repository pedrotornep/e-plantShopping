
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

import "./App.css";

function App() {

  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    document.title = "Paradise Nursery | Tropical Colombiano";
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="app">

      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {currentPage === "home" && (
        <Home setCurrentPage={setCurrentPage} />
      )}

      {currentPage === "products" && (
        <ProductList />
      )}

      {currentPage === "cart" && (
        <Cart setCurrentPage={setCurrentPage} />
      )}

      <footer className="footer">

        <h2>🌿 Paradise Nursery</h2>

        <p>
          La naturaleza colombiana en tu hogar.
        </p>

        <p>
          © 2026 Paradise Nursery. Todos los derechos reservados.
        </p>

      </footer>

    </div>
  );
}

export default App;

