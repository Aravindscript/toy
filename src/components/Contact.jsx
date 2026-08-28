import { Link } from "react-router-dom";
import React from "react";
import"../assets/style/style.css";

function Contact() {

  return (
    <div>

      
      <nav className="navbar">

        <h2>🧸 ToyLand</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart 🛒</Link>
          <Link to="/contact">Contact</Link>
        </div>

      </nav>

      
      <section className="contact">

        <h1>Contact Us</h1>

        <p>
          Have a question? We are happy to help!
        </p>

        <form>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

        <div className="contact-info">

          <p>📧 support@toyland.com</p>
         <p>📞 +91 8076342318</p>
          <p>📍 Trichy, Tamil Nadu</p>

        </div>

      </section>

    
      <footer className="footer">

        <div>
          <h3>🧸 ToyLand</h3>
          <p>Fun toys for happy kids!</p>
        </div>

        <div>
          <h4>Quick Links</h4>

          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h4>Contact</h4>
          <p>📧 support@toyland.com</p>
          <p>📞 +91 8076342318</p>
        </div>

        <p className="copyright">
          © 2026 ToyLand | All Rights Reserved
        </p>

      </footer>

    </div>
  );
}

export default Contact;