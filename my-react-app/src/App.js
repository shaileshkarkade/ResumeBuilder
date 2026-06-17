import React, { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginMsg, setLoginMsg] = useState("");

  const loginHandler = () => {
    if (email === "") {
      setLoginMsg("Email is required");
    } else if (!email.includes("@gmail.com")) {
      setLoginMsg("Email must contain @gmail.com");
    } else if (password.length < 6) {
      setLoginMsg("Password too short");
    } else {
      setLoginMsg("Login Successful");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Login Form</h1>

      <input
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <input
        type="checkbox"
        onChange={() => setShowPassword(!showPassword)}
      />
      Show Password
      <br /><br />

      <button onClick={loginHandler}>Login</button>

      <p>{loginMsg}</p>

      <hr />

      <h1>Registration Form</h1>

      <form>
        <h3>Personal Details</h3>

        <input type="text" placeholder="Full Name" />
        <br /><br />

        <input type="email" placeholder="Email" />
        <br /><br />

        <input type="text" placeholder="Phone Number" />
        <br /><br />

        <input type="number" placeholder="Age" />
        <br /><br />

        <label>Gender:</label>
        <input type="radio" name="gender" /> Male
        <input type="radio" name="gender" /> Female
        <br /><br />

        <h3>Account Details</h3>

        <input type="text" placeholder="Username" />
        <br /><br />

        <input type="password" placeholder="Password" />
        <br /><br />

        <input type="password" placeholder="Confirm Password" />
        <br /><br />

        <h3>Address Details</h3>

        <input type="text" placeholder="Country" />
        <br /><br />

        <input type="text" placeholder="State" />
        <br /><br />

        <input type="text" placeholder="City" />
        <br /><br />

        <input type="text" placeholder="Pincode" />
        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default App;