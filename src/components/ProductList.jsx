
import { useDispatch } from "react-redux";

import { addToCart } from "../redux/CartSlice";

import plants from "../data/plants";

function ProductList() {

  const dispatch = useDispatch();

  const categories = [
    "Plantas Tropicales",
    "Plantas Aromáticas"
  ];

  const formatPrice = (price) => {
    return price.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    });
  };

  return (
    <main className="products-page">

      <header className="products-header">

        <span className="section-label">
          NUESTRA COLECCIÓN
        </span>

        <h1>Descubre el encanto tropical</h1>

        <p>
          Plantas seleccionadas para llenar tus espacios
          de naturaleza y color.
        </p>

      </header>

      {categories.map(category => (

        <section
          key={category}
          className="category-section"
        >

          <h2>{category}</h2>

          <div className="products-grid">

            {plants
              .filter(plant => plant.category === category)
              .map(plant => (

                <article
                  className="product-card"
                  key={plant.id}
                >

                  <div className="product-image-container">

                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="product-image"
                      loading="lazy"
                    />

                    <span className="product-tag">
                      {category}
                    </span>

                  </div>

                  <div className="product-info">

                    <h3>{plant.name}</h3>

                    <p>{plant.description}</p>

                    <div className="plant-care">
                      <span>☀️ {plant.light}</span>
                      <span>💧 {plant.watering}</span>
                    </div>

                    <div className="product-bottom">

                      <strong>
                        {formatPrice(plant.price)}
                      </strong>

                      <button
                        className="primary-button"
                        onClick={() => dispatch(addToCart(plant))}
                        aria-label={`Agregar ${plant.name} al carrito`}
                      >
                        Agregar +
                      </button>

                    </div>

                  </div>

                </article>

              ))}

          </div>

        </section>

      ))}

    </main>
  );
}

export default ProductList;
