import { Link } from "react-router-dom";
import React from "react";
import"../assets/style/style.css";

function Home() {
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

      
      <section className="hero">
        <div>
          <h1>Welcome to ToyLand</h1>

          <p>
            Discover amazing toys for happy and creative kids.
          </p>

          <Link to="/products">
            <button>Shop Now</button>
          </Link>
        </div>

        <div className="hero-toys">
          🧸 🚗 🧩 🤖
        </div>
      </section>

     
      <section className="section">

        <h2>Shop by Category</h2>

        <div className="category-container">

          <div className="category">
            <span>🧸</span>
            <h3>Soft Toys</h3>
          </div>

          <div className="category">
            <span>🚗</span>
            <h3>Vehicles</h3>
          </div>

          <div className="category">
            <span>🧩</span>
            <h3>Puzzles</h3>
          </div>

          <div className="category">
            <span>🤖</span>
            <h3>Learning Toys</h3>
          </div>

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

export default Home;