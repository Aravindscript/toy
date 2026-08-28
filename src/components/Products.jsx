import { Link } from "react-router-dom";
import React from "react";
import"../assets/style/style.css";
import c1 from "../assets/images/c1.jpg";
import c2 from "../assets/images/c2.jpg";
import c3 from "../assets/images/c3.jpg";
import c4 from "../assets/images/c4.jpg";
import c5 from "../assets/images/c5.jpg";
import c6 from "../assets/images/c6.jpg";



function Products() {

  const products = [
    {
      id: 1,
      name: "Teddy Bear",
      image: c1,
      description: "Soft and cuddly teddy bear for kids.",
      price: 499,
      oldPrice: 699,
      discount: "29% OFF"
    },
    {
      id: 2,
      name: "Toy Car",
      image: c2,
      description: "Colorful racing car for kids.",
      price: 299,
      oldPrice: 399,
      discount: "25% OFF"
    },
    {
      id: 3,
      name: "Toy Robot",
      image: c3,
      description: "Fun and interactive robot toy.",
      price: 799,
      oldPrice: 999,
      discount: "20% OFF"
    },
    {
      id: 4,
      name: "Building Blocks",
      image: c4,
      description: "Creative building blocks for children.",
      price: 599,
      oldPrice: 799,
      discount: "25% OFF"
    },
    {
      id: 5,
      name: "Puzzle Game",
      image: c5,
      description: "Fun puzzle game for kids.",
      price: 349,
      oldPrice: 499,
      discount: "30% OFF"
    },
    {
      id: 6,
      name: "Yo-Yo",
      image: c6,
      description: "Classic yo-yo toy for endless fun.",
      price: 199,
      oldPrice: 299,
      discount: "33% OFF"
    }
  ];

  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">

        <h2>ToyLand</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/contact">Contact</Link>
        </div>

      </nav>


     
      <section className="products-section">

        <h1>Our Collection</h1>

        <p className="subtitle">
          Explore fun and exciting toys for kids.
        </p>

        <div className="products-container">

          {products.map((product) => (

            <div className="product-card" key={product.id}>

              {/* Discount */}
              <span className="discount">
                {product.discount}
              </span>

              {/* Real Product Image */}
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <div className="product-info">

                <h3>{product.name}</h3>

                <p className="description">
                  {product.description}
                </p>

                <div className="price-section">

                  <span className="price">
                    ₹{product.price}
                  </span>

                  <span className="old-price">
                    ₹{product.oldPrice}
                  </span>

                </div>

                <Link to={`/product/${product.id}`}>
                  <button className="details-button">
                    View Details
                  </button>
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>


      
      <footer className="footer">

        <div>
          <h3>ToyLand</h3>
          <p>Quality toys for kids.</p>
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
          <p>support@toyland.com</p>
          <p>📞 +91 8076342318</p>
        </div>

      </footer>

    </div>
  );
}

export default Products;



