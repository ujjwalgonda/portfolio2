import "./about.css";

export default function About() {
  return (
    <section className="about-page">

      {/* HERO SECTION */}
      <div className="about-hero">
        <div className="overlay">
          <h1>About Indya Poshakh</h1>
          <p>
            Where Heritage Weaves Meet Modern Elegance
          </p>
        </div>
      </div>

      {/* STORY SECTION */}
      <div className="about-container">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Indya Poshakh was born from a passion to revive India’s timeless
            craftsmanship while embracing contemporary silhouettes. Every thread,
            every weave, and every embellishment reflects a deep respect for
            tradition blended with modern sophistication.
          </p>
          <p>
            From bridal couture to luxury pret wear, our collections are
            thoughtfully curated to celebrate individuality, elegance, and
            cultural heritage.
          </p>
        </div>

        <div className="about-image">
          <img
            src="#"
            alt="fashion"
          />
        </div>
      </div>

      {/* VISION & MISSION */}
      <div className="vision-section">
        <div className="vision-card">
          <h3>Our Vision</h3>
          <p>
            To redefine ethnic fashion globally by blending heritage artistry
            with modern luxury.
          </p>
        </div>

        <div className="vision-card">
          <h3>Our Mission</h3>
          <p>
            To craft timeless ensembles that celebrate culture, elegance,
            and refined craftsmanship.
          </p>
        </div>

        <div className="vision-card">
          <h3>Craftsmanship</h3>
          <p>
            Every piece is handcrafted with intricate embroidery,
            premium fabrics, and attention to detail.
          </p>
        </div>
      </div>

    </section>
  );
}
