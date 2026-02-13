import ProjectCard from "../components/ProjectCard";
import "./projects.css";

export default function Projects() {
  return (
    <section className="projects-page">

      <div className="projects-hero">
        <h5>OUR COLLECTIONS</h5>
        <h1>Crafted With Elegance & Heritage</h1>
        <p>
          Explore our signature creations that blend traditional artistry
          with modern sophistication. Each collection reflects timeless
          luxury and refined craftsmanship.
        </p>
      </div>

      <div className="projects-grid">
        <ProjectCard
          title="Bridal Couture"
          desc="Luxurious handcrafted bridal lehengas designed with intricate embroidery and heritage fabrics."
        />
        <ProjectCard
          title="Festive Collection"
          desc="Elegant sarees and anarkalis curated for celebrations and grand occasions."
        />
        <ProjectCard
          title="Luxury Pret Wear"
          desc="Modern ethnic silhouettes crafted for contemporary elegance and effortless grace."
        />
        <ProjectCard
          title="Designer Dupattas"
          desc="Premium organza and silk dupattas adorned with delicate detailing."
        />
        <ProjectCard
          title="Royal Sarees"
          desc="Handwoven sarees featuring rich textures, vibrant palettes, and timeless charm."
        />
        <ProjectCard
          title="Statement Ensembles"
          desc="Exclusive couture pieces that redefine modern ethnic fashion."
        />
        <ProjectCard
          title="Mehendi Special"
          desc="Vibrant and playful ensembles crafted for joyful pre-wedding celebrations."
        />
        <ProjectCard
          title="Reception Wear"
          desc="Sophisticated gowns and lehengas designed for grand evening elegance."
        />
        <ProjectCard
          title="Silk Heritage Collection"
          desc="Timeless silk creations inspired by India’s rich weaving traditions."
        />
        <ProjectCard
          title="Anarkali Series"
          desc="Flowing silhouettes blended with intricate detailing for regal charm."
        />
        <ProjectCard
          title="Luxury Bridal Sarees"
          desc="Opulent sarees featuring zari work and handcrafted embellishments."
        />
        <ProjectCard
          title="Limited Edition Couture"
          desc="Exclusive designer pieces created in limited quantities for true luxury connoisseurs."
        />
      </div>


      <div className="projects-cta">
        <h2>Experience Timeless Luxury</h2>
        <p>
          Discover fashion that transcends trends and celebrates
          craftsmanship in every detail.
        </p>
        <button className="gold-btn">Explore Full Collection</button>
      </div>

    </section>
  );
}
