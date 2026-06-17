
function Products() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      <div
        style={{
          border: "1px solid gray",
          width: "250px",
          padding: "10px",
          textAlign: "center"
        }}
      >
        <img
          src="https://via.placeholder.com/200"
          alt="product"
        />

        <h3>Laptop</h3>
        <p>Price: ₹50000</p>

        <button>Buy Now</button>
      </div>
    </div>
  );
}

export default Products;