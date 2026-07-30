import {
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaClock,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Us</h2>

      <div className="contact-cards">

        <div className="contact-card">
          <FaMapMarkerAlt />
          <h3>Address</h3>
          <p>Saksakieh, South Lebanon</p>
        </div>

        <div className="contact-card">
          <FaPhone />
          <h3>Phone</h3>
          <p>+961 81 271 828</p>
        </div>

        <div className="contact-card">
          <FaEnvelope />
          <h3>Email</h3>
          <p>alyhaydar.474@gmail.com</p>
        </div>

        <div className="contact-card">
          <FaClock />
          <h3>Opening Hours</h3>
          <p>Mon - Sun</p>
          <p>10:00 AM - 11:00 PM</p>
        </div>

      </div>
    </section>
  );
}

export default Contact;