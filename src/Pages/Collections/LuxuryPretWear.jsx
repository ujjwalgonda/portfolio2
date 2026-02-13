import "./pret.css";

export default function LuxuryPretWear() {
  return (
    <section className="pret-page">

      {/* HERO SECTION */}
      <div className="pret-hero">
        <div className="pret-overlay">
          <h1>Luxury Pret Wear</h1>
          <p>
            Modern ethnic silhouettes crafted for contemporary elegance and effortless grace.
          </p>
        </div>
      </div>

      {/* COLLECTION GRID */}
      <div className="pret-collection">

        <div className="pret-card">
          <img src="https://images.unsplash.com/photo-1583391733956-6c78276477e2" alt="pret" />
          <h3>Chic Pastel Set</h3>
        </div>

        <div className="pret-card">
          <img src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7" alt="pret" />
          <h3>Contemporary Kurta</h3>
        </div>

        <div className="pret-card">
          <img src="https://images.unsplash.com/photo-1603252109303-2751441dd157" alt="pret" />
          <h3>Elegant Evening Suit</h3>
        </div>

        <div className="pret-card">
          <img src="https://images.unsplash.com/photo-1610186593977-82d0b8c82b8d" alt="pret" />
          <h3>Minimal Luxe Ensemble</h3>
        </div>

      </div>

    </section>
  );
}
