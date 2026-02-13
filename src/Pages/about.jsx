import "./about.css";

export default function About() {
  return (
    <section className="about-page">

      {/* HERO SECTION */}
      <div className="about-hero">
        <div className="about-overlay">
          <h1>About Indya Poshakh</h1>
          <p>
            Celebrating Heritage. Redefining Luxury.
          </p>
        </div>
      </div>

      {/* STORY SECTION */}
      <div className="about-container">

        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Indya Poshakh was founded with a vision to preserve India’s
            timeless textile traditions while presenting them through a
            contemporary lens. Our creations embody refined craftsmanship,
            heritage weaves, and modern silhouettes designed for today’s
            confident woman.
          </p>

          <p>
            Every ensemble reflects dedication to detail — from intricate
            embroidery and luxurious fabrics to flawless finishing.
            We believe fashion is not just attire; it is identity,
            culture, and self-expression.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1583391733956-6c78276477e2"
            alt="fashion"
          />
        </div>

      </div>

      {/* VALUES SECTION */}
      <div className="values-section">

        <div className="value-card">
          <h3>Our Vision</h3>
          <p>
            To position Indian heritage fashion on the global stage
            through timeless luxury and modern elegance.
          </p>
        </div>

        <div className="value-card">
          <h3>Our Mission</h3>
          <p>
            To craft exclusive collections that blend tradition,
            artistry, and innovation.
          </p>
        </div>

        <div className="value-card">
          <h3>Craftsmanship</h3>
          <p>
            Handcrafted detailing, premium fabrics, and meticulous
            finishing define every Indya Poshakh creation.
          </p>
        </div>

      </div>

    </section>
  );
}
