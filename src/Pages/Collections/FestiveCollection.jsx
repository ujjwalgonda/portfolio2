import "./festive.css";

export default function FestiveCollection() {
  return (
    <section className="festive-page">

      {/* HERO SECTION */}
      <div className="festive-hero">
        <div className="festive-overlay">
          <h1>Festive Collection</h1>
          <p>
            Elegant sarees and anarkalis curated for celebrations and grand occasions.
          </p>
        </div>
      </div>

      {/* COLLECTION GRID */}
      <div className="festive-collection">

        <div className="festive-card">
          <img src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf" alt="festive" />
          <h3>Banarasi Silk Saree</h3>
        </div>

        <div className="festive-card">
          <img src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7" alt="festive" />
          <h3>Royal Anarkali Set</h3>
        </div>

        <div className="festive-card">
          <img src="https://images.unsplash.com/photo-1583391733977-6c78276477e2" alt="festive" />
          <h3>Festive Zari Saree</h3>
        </div>

        <div className="festive-card">
          <img src="https://images.unsplash.com/photo-1593032457868-58f5a0a6a8f4" alt="festive" />
          <h3>Celebration Lehenga</h3>
        </div>

      </div>

    </section>
  );
}
