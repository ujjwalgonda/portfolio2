import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <h2 className="footer-logo">Indya Poshakh</h2>

        <p className="footer-text">
          Elevating fashion with signature designs, luxury textures, and timeless elegance.
        </p>



        <div className="social-icons">
          <a href="#" target="_blank" rel="noreferrer"><FaFacebookF /></a>
          <a href="#" target="_blank" rel="noreferrer"><FaInstagram /></a>
          <a href="#" target="_blank" rel="noreferrer"><FaTwitter /></a>
          <a href="#" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
          <a href="#" target="_blank" rel="noreferrer"><FaGithub /></a>
        </div>

        <p className="copyright">
          © 2026 Indya Poshakh | All Rights Reserved
        </p>

      </div>
    </footer>
  );
}
