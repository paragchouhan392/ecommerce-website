import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./HomePage.css";

export default function HomePage() {
  const addToCart = async (id) => {
    await api.post("/cart-items", {
      productId: id,
    });

    //alert("Added to cart");
  };

  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await api.get("/products");

      setProducts(res.data.data);
    };

    fetchProducts();
  }, []);

  return (
    <div>
      {/* Header */}
      <header className="header">
        <h1 className="logo">Ecommerce Store</h1>

        <button className="cartButton" onClick={() => navigate("/cart")}>
          Go to Cart
        </button>
      </header>

      {/* Products */}
      <div className="productsContainer">
        {products.map((product) => (
          <div key={product._id} className="productCard">
            <img
              src={`http://localhost:3000/${product.image}`}
              alt={product.name}
              className="productImage"
            />

            <h3 className="productName">{product.name}</h3>

            <p className="productPrice">₹{product.priceCents}</p>

            <button
              onClick={() => addToCart(product._id)}
              className="addCartBtn"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
