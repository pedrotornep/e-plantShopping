
import { useSelector } from "react-redux";

function Navbar({ currentPage, setCurrentPage }) {

  const cartItems = useSelector(
    state => state.cart.items
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">

      <button
        className="logo"
        onClick={() => setCurrentPage("home")}
      >
        <span>🌿</span>
        Paradise Nursery
      </button>

      <div className="nav-links">

        <button
          className={currentPage === "home" ? "active" : ""}
          onClick={() => setCurrentPage("home")}
        >
          Inicio
        </button>

        <button
          className={currentPage === "products" ? "active" : ""}
          onClick={() => setCurrentPage("products")}
        >
          Nuestra colección
        </button>

        <button
          className={currentPage === "cart" ? "active" : ""}
          onClick={() => setCurrentPage("cart")}
        >
          🛒 Carrito
          <span className="cart-count">
            {totalItems}
          </span>
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
