
import React from "react";
import"../assets/style/style.css";

import { Link, useParams } from "react-router-dom";
import c1 from "../assets/images/c1.jpg";
import c2 from "../assets/images/c2.jpg";
import c3 from "../assets/images/c3.jpg";
import c4 from "../assets/images/c4.jpg";
import c5 from "../assets/images/c5.jpg";
import c6 from "../assets/images/c6.jpg";





function ProductDetails() {

  const { id } = useParams();

  const products = [
    {
      id: 1,
      name: "Teddy Bear",
      image: c1,
      description: "Soft and cuddly teddy bear, perfect for kids.",
      price: 499,
      oldPrice: 699,
      discount: "29% OFF"
    },
    {
      id: 2,
      name: "Toy Car",
      image: c2,
      description: "Colorful toy car for fun and exciting play.",
      price: 299,
      oldPrice: 399,
      discount: "25% OFF"
    },
    {
      id: 3,
      name: "Toy Robot",
      image: c3,
      description: "Fun interactive robot toy for children.",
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
      description: "Interesting puzzle game for kids.",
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

  
  const product = products.find(
    (item) => item.id === Number(id)
  );

 
  const addToCart = () => {

    const oldCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = oldCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {

      updatedCart = oldCart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      );

    } else {

      updatedCart = [
        ...oldCart,
        {
          ...product,
          quantity: 1
        }
      ];

    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    alert(`${product.name} added to cart!`);
  };

 
  if (!product) {
    return (
      <div>

        <nav className="navbar">
          <h2>ToyLand</h2>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>

        <div className="not-found">
          <h2>Product Not Found</h2>

          <Link to="/products">
            <button>Back to Products</button>
          </Link>
        </div>

      </div>
    );
  }

  return (
    <div>

      

      <nav className="navbar">

        <h2>ToyLand</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/contact">Contact</Link>
        </div>

      </nav>


      

      <section className="product-details">

        <div className="details-image">

          <img
            src={product.image}
            alt={product.name}
          />

        </div>


        <div className="details-info">

          <span className="details-discount">
            {product.discount}
          </span>

          <h1>{product.name}</h1>

          <p className="details-description">
            {product.description}
          </p>

          <div className="details-price">

            <span className="current-price">
              ₹{product.price}
            </span>

            <span className="old-price">
              ₹{product.oldPrice}
            </span>

          </div>

          <button
            className="add-cart-button"
            onClick={addToCart}
          >
            Add to Cart
          </button>

          <Link to="/products">
            <button className="back-button">
              Back to Products
            </button>
          </Link>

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

export default ProductDetails;