import "./bridal.css";

export default function BridalCouture() {
  return (
    <section className="bridal-page">

      {/* HERO SECTION */}
      <div className="bridal-hero">
        <div className="bridal-overlay">
          <h1>Bridal Couture</h1>
          <p>
            Luxurious handcrafted bridal lehengas designed with intricate embroidery and heritage fabrics.
          </p>
        </div>
      </div>

      {/* COLLECTION GRID */}
      <div className="bridal-collection">

        <div className="bridal-card">
          <img src="https://images.unsplash.com/photo-1593032465171-8d7e6a454893" alt="bridal" />
          <h3>Royal Red Lehenga</h3>
        </div>

        <div className="bridal-card">
          <img src="https://images.unsplash.com/photo-1603252109303-2751441dd157" alt="bridal" />
          <h3>Ivory Gold Bridal Set</h3>
        </div>

        <div className="bridal-card">
          <img src="https://images.unsplash.com/photo-1583391733956-6c78276477e2" alt="bridal" />
          <h3>Heritage Zardozi Lehenga</h3>
        </div>

        <div className="bridal-card">
          <img src="https://images.unsplash.com/photo-1610186593977-82d0b8c82b8d" alt="bridal" />
          <h3>Modern Regal Bride</h3>
        </div>

      </div>

    </section>
  );
}
