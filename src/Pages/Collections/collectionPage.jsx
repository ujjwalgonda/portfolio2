import { useParams } from "react-router-dom";
import "./collection.css";

const collections = {
  bridal: {
    title: "Bridal Couture",
    desc: "Handcrafted bridal lehengas designed with intricate embroidery and royal detailing.",
    images: [
      "https://images.unsplash.com/photo-1593032465171-8d7e6a454893",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157",
      "https://images.unsplash.com/photo-1610186593977-82d0b8c82b8d",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2"
    ]
  },

  festive: {
    title: "Festive Collection",
    desc: "Elegant sarees and anarkalis curated for celebrations and grand occasions.",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
      "https://images.unsplash.com/photo-1583391733977-6c78276477e2",
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7",
      "https://images.unsplash.com/photo-1593032457868-58f5a0a6a8f4"
    ]
  }
};

export default function CollectionPage() {
  const { id } = useParams();
  const collection = collections[id];

  if (!collection) return <h2 style={{textAlign:"center"}}>Collection Not Found</h2>;

  return (
    <section className="collection-page">

      <div className="collection-hero">
        <h1>{collection.title}</h1>
        <p>{collection.desc}</p>
      </div>

      <div className="collection-grid">
        {collection.images.map((img, index) => (
          <div key={index} className="collection-card">
            <img src={img} alt="fashion" />
          </div>
        ))}
      </div>

    </section>
  );
}
