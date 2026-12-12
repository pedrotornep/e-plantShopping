
import { useSelector, useDispatch } from "react-redux";

import CartItem from "./CartItem";

import { clearCart } from "../redux/CartSlice";

function Cart({ setCurrentPage }) {

  const dispatch = useDispatch();

  const cartItems = useSelector(
    state => state.cart.items
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const formatPrice = (price) => {
    return price.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    });
  };

  const handleCheckout = () => {

    if (cartItems.length === 0) return;

    alert("¡Gracias por elegir Paradise Nursery! 🌿");

    dispatch(clearCart());

    setCurrentPage("home");
  };

  return (
    <main className="cart-page">

      <header className="cart-header">

        <span className="section-label">
          TU SELECCIÓN NATURAL
        </span>

        <h1>Tu carrito de compras</h1>

      </header>

      {cartItems.length === 0 ? (

        <div className="empty-cart">

          <span className="empty-cart-icon">🪴</span>

          <h2>Tu carrito está esperando vida.</h2>

          <p>
            Todavía no has seleccionado ninguna planta.
            Descubre nuestra colección tropical.
          </p>

          <button
            className="primary-button"
            onClick={() => setCurrentPage("products")}
          >
            Explorar plantas
          </button>

        </div>

      ) : (

        <div className="cart-layout">

          <section className="cart-list">

            {cartItems.map(item => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}

          </section>

          <aside className="cart-summary">

            <h2>Resumen de compra</h2>

            <div className="summary-line">
              <span>Cantidad de plantas</span>
              <strong>{totalQuantity}</strong>
            </div>

            <div className="summary-line">
              <span>Productos diferentes</span>
              <strong>{cartItems.length}</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <button
              className="secondary-button full-button"
              onClick={() => setCurrentPage("products")}
            >
              Continuar comprando
            </button>

            <button
              className="primary-button full-button"
              onClick={handleCheckout}
            >
              Pagar
            </button>

            <p className="checkout-note">
              Gracias por apoyar nuestra tienda botánica.
            </p>

          </aside>

        </div>

      )}

    </main>
  );
}

export default Cart;
