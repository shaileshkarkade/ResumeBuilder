import React from "react";

function Product() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "₹55,000",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    },
    {
      id: 2,
      name: "Smartphone",
      price: "₹25,000",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    },
    {
      id: 3,
      name: "Headphones",
      price: "₹2,500",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: "₹5,000",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    },
    {
      id: 5,
      name: "Camera",
      price: "₹45,000",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
    },
    {
      id: 6,
      name: "Shoes",
      price: "₹3,000",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    },
  ];

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px", justifyContent: "center" }}>
      {products.map((item) => (
        <div
          key={item.id}
          style={{
            width: "250px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "10px",
            textAlign: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />

          <h2>{item.name}</h2>
          <h3>{item.price}</h3>

          <button
            style={{
              padding: "10px 20px",
              backgroundColor: "blue",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Product;