import { Link } from "react-router-dom";

export default function ProjectCard({ title, desc }) {

  const slug = title
    .toLowerCase()
    .replace(/\s+/g, "-");   // space ko dash me convert karega

  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{desc}</p>

      <Link to={`/${slug}`} className="gold-btn">
        View Collection
      </Link>
    </div>
  );
}
