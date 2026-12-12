
import AboutUs from "./AboutUs";

function Home({ setCurrentPage }) {

  return (
    <main>

      <section className="hero">

        <div className="hero-content">

          <span className="hero-label">
            INSPIRADO EN LA NATURALEZA COLOMBIANA
          </span>

          <h1>
            La naturaleza
            <br />
            colombiana
            <br />
            en tu hogar.
          </h1>

          <p>
            Descubre nuestra colección de plantas
            tropicales y aromáticas. Dale vida a tus
            espacios con la magia de la naturaleza.
          </p>

          <button
            className="primary-button"
            onClick={() => setCurrentPage("products")}
          >
            Explorar colección →
          </button>

        </div>

        <div className="hero-decoration">
          <span>COLECCIÓN BOTÁNICA</span>
          <strong>Hecho para amar la naturaleza.</strong>
        </div>

      </section>

      <AboutUs />

    </main>
  );
}

export default Home;
