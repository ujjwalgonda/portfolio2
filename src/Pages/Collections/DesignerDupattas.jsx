import "./dupattas.css";

export default function DesignerDupattas() {
  return (
    <section className="dupatta-page">

      {/* HERO SECTION */}
      <div className="dupatta-hero">
        <div className="dupatta-overlay">
          <h1>Designer Dupattas</h1>
          <p>
            Premium organza and silk dupattas adorned with delicate detailing.
          </p>
        </div>
      </div>

      {/* INTRO SECTION */}
      <div className="dupatta-intro">
        <h2>Elegance in Every Drape</h2>
        <p>
          Our designer dupattas are crafted from luxurious organza and pure silk,
          featuring intricate embroidery, zari borders, and handcrafted embellishments.
          Each piece adds a refined statement to your ensemble.
        </p>
      </div>

      {/* PRODUCT GRID */}
      <div className="dupatta-grid">

        <div className="dupatta-card">
          <img src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7" alt="dupatta" />
          <h3>Ivory Organza Dupatta</h3>
        </div>

        <div className="dupatta-card">
          <img src="https://images.unsplash.com/photo-1603252109303-2751441dd157" alt="dupatta" />
          <h3>Silk Zari Border Dupatta</h3>
        </div>

        <div className="dupatta-card">
          <img src="https://images.unsplash.com/photo-1583391733956-6c78276477e2" alt="dupatta" />
          <h3>Pastel Embroidered Organza</h3>
        </div>

        <div className="dupatta-card">
          <img src="https://images.unsplash.com/photo-1610186593977-82d0b8c82b8d" alt="dupatta" />
          <h3>Royal Silk Statement Dupatta</h3>
        </div>

      </div>

    </section>
  );
}
