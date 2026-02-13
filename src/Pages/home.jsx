import { Link } from "react-router-dom";
import "./home.css";
import { Typewriter } from "react-simple-typewriter";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2 className="subtitle">ETHNIC COUTURE & DESIGN STUDIO</h2>

        <h1 className="hero-title">
          Discover{" "}
          <span className="typing-text">
            <Typewriter
              words={[
                "Mens, Womens & Kids Wear",
                "Luxury Ethnic Wear",
                "Timeless Elegance",
                "Modern Couture",
              ]}
              loop={true}
              cursor
              cursorStyle=" "
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </h1>


        <p className="description">
          Indya Poshakh was born from a deep admiration for India’s rich textile heritage and the timeless elegance woven into every thread of its cultural legacy. Our journey began with a simple yet powerful vision — to celebrate tradition while embracing the spirit of modern sophistication. We believe fashion is more than clothing; it is an expression of identity, confidence, and grace.

          Quality is at the heart of everything we create. From sourcing premium fabrics to perfecting the final stitch, we ensure that every garment meets the highest standards of excellence. Attention to detail defines our identity — delicate embellishments, balanced silhouettes, and harmonious color stories come together to create designs that feel timeless yet relevant.

          Welcome to Indya Poshakh — where every thread tells a story of grace, heritage, and enduring luxury.
        </p>



        <div className="hero-buttons">
          <Link to="/projects" className="primary-btn">
            Explore Collection
          </Link>

          <Link to="https://indyaposhakh.netlify.app/about-us" className="secondary-btn">
            Our Story
          </Link>

          <Link to="/contact" className="outline-btn">
            Contact Us
          </Link>

          <a href="https://indyaposhakh.netlify.app/" className="gold-btn">
            Shop Now
          </a>
        </div>


        <div className="stats">
          <div>
            <h2>25+</h2>
            <p>Projects Completed</p>
          </div>
          <div>
            <h2>2+</h2>
            <p>Years Experience</p>
          </div>
          <div>
            <h2>15+</h2>
            <p>Happy Clients</p>
          </div>
        </div>
      </div>

      <div className="hero-glow"></div>
    </section>
  );
}
