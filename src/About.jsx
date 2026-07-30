import { FaLeaf, FaUserTie, FaClock, FaStar } from "react-icons/fa";

function About() {
  return (
    <section className="about">
      <h2>About Golden Taste</h2>

      <p>
        Welcome to Golden Taste, where every meal is prepared
        with passion and the finest ingredients.
      </p>

      <div className="about-features">
        <div>
          <FaLeaf />
                  <h3>Fresh Ingredients</h3>
                  <p>Fresh, high-quality ingredients are carefully selected everyday for the best taste</p>
        </div>

        <div>
          <FaUserTie />
            <h3>Professional Chefs</h3>
            <p>Our experienced chefs prepare every meal with passion and care.</p>
        </div>

        <div>
          <FaClock />
                  <h3>Fast Service</h3>
                  <p>Enjoy your favorite dishes served quickly without compromising quality</p>
        </div>

        <div>
          <FaStar />
                  <h3>Luxury Experience</h3>
                  <p>Elegant atmosphere, premium quality, and unforgettable moments</p>
        </div>
      </div>
    </section>
  );
}

export default About;