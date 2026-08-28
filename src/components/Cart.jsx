

import"../assets/style/style.css";

import { Link } from "react-router-dom";
import React,{useState,useEffect} from "react";





function Cart() {
  const [cart, setCart] = useState([]);

 
  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(savedCart);
  }, []);

  
  const removeFromCart = (id) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

 
  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1
          }
        : item
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  
  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1
            }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  
  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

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


     
      <section className="cart-section">

        <h1>Shopping Cart</h1>

        {cart.length === 0 ? (

          <div className="empty-cart">
            <h2>Your cart is empty</h2>

            <Link to="/products">
              <button>Continue Shopping</button>
            </Link>
          </div>

        ) : (

          <div className="cart-container">

            <div className="cart-items">

              {cart.map((item) => (

                <div
                  className="cart-item"
                  key={item.id}
                >

                
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-info">

                    <h3>{item.name}</h3>

                    <p>
                      ₹{item.price}
                    </p>

                    <div className="quantity">

                      <button
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        -
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="remove-button"
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>


           
            <div className="cart-total">

              <h2>Cart Summary</h2>

              <h3>
                Total: ₹{total}
              </h3>

              <button className="checkout-button">
                Checkout
              </button>

            </div>

          </div>

        )}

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

export default Cart;