import React from "react";

function Home() {
  return (
    <div
      style={{ 


       backgroundImage:
          "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",   
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "black",
        textAlign: "center",
      }}
    >
      <div>
        <h1>Welcome to My E-Commerce Store</h1>
        <p>Best Deals, Best Prices, Best Shopping Experience</p>

        <button
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            color:"blue",
          }}
        >
          Shop Now
        </button>
      </div>
    </div>
  );
}

export default Home;