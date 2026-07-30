import {
    FaFacebook,
    FaInstagram,
    FaWhatsapp,
    FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <h2>Golden Taste</h2>

      <div className="social-icons">
        <FaFacebook />
        <FaInstagram />
        <FaWhatsapp />
        <FaEnvelope />
      </div>

      <p>© 2026 Golden Taste. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;