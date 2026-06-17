import React from "react";

function About() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>About Us</h1>

      <img
        src="https://picsum.photos/600/300"
        alt="About"
        style={{
          width: "600px",
          maxWidth: "100%",
          borderRadius: "10px",
        }}
      />

      <p>Welcome to our E-Commerce Website.</p>
    </div>
  );
}

export default About;