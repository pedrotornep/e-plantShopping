
import { useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../redux/CartSlice";

function CartItem({ item }) {

  const dispatch = useDispatch();

  const formatPrice = (price) => {
    return price.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    });
  };

  const subtotal = item.price * item.quantity;

  return (
    <article className="cart-item">

      <img
        src={item.image}
        alt={item.name}
        className="cart-image"
      />

      <div className="cart-item-info">

        <h3>{item.name}</h3>

        <p>
          Precio unitario: {formatPrice(item.price)}
        </p>

        <div className="quantity-controls">

          <button
            onClick={() => dispatch(decreaseQuantity(item.id))}
            aria-label={`Disminuir cantidad de ${item.name}`}
          >
            −
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() => dispatch(increaseQuantity(item.id))}
            aria-label={`Aumentar cantidad de ${item.name}`}
          >
            +
          </button>

        </div>

        <p className="subtotal">
          Subtotal: <strong>{formatPrice(subtotal)}</strong>
        </p>

        <button
          className="remove-button"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Eliminar producto
        </button>

      </div>

    </article>
  );
}

export default CartItem;
