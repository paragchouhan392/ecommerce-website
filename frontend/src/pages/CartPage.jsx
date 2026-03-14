import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./CartPage.css";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [final, setFinal] = useState(0);

  const navigate = useNavigate();

  const fetchCart = async () => {
    const res = await api.get("/cart-items/summary");

    setCart(res.data.cartItems);
    setTotal(res.data.totalPrice);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (id) => {
    await api.delete(`/cart-items/${id}`);
    fetchCart();
  };

  const applyCoupon = async () => {
    const res = await api.post("/coupons/apply", {
      code: coupon,
    });

    setDiscount(res.data.discount);
    setFinal(res.data.finalPrice);
  };

  return (
    <div className="cartPage">
      {/* Header */}

      <div className="cartHeader">
        <h1>Your Cart</h1>

        <button className="backButton" onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </div>

      <div className="cartContainer">
        {/* Cart Items */}

        <div className="cartItems">
          {cart.map((item) => (
            <div key={item._id} className="cartItem">
              <img
                src={`http://localhost:3000/${item.productId.image}`}
                className="cartImage"
              />

              <div className="cartInfo">
                <h3>{item.productId.name}</h3>

                <p>Price: ₹{item.productId.priceCents}</p>

                <p>Quantity: {item.quantity}</p>

                <button
                  className="removeBtn"
                  onClick={() => removeItem(item._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}

        <div className="summaryBox">
          <h2>Order Summary</h2>

          <p>Total: ₹{total}</p>

          <input
            placeholder="Enter coupon"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            className="couponInput"
          />

          <button className="applyBtn" onClick={applyCoupon}>
            Apply Coupon
          </button>

          <p>Discount: ₹{discount}</p>

          <h3>Final Price: ₹{final || total}</h3>

          <button className="checkoutBtn">Checkout</button>
        </div>
      </div>
    </div>
  );
}
