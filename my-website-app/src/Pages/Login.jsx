import React, { useState } from "react";

function Login() {
  const [isLogin, setIsLogin] = useState(true);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      alert("Please fill all fields");
      return;
    }

    alert("Login Successful");
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (
      !signupData.name ||
      !signupData.email ||
      !signupData.password
    ) {
      alert("Please fill all fields");
      return;
    }

    alert("Signup Successful");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{isLogin ? "Login" : "Sign Up"}</h1>

      {isLogin ? (
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter Email"
            value={loginData.email}
            onChange={(e) =>
              setLoginData({
                ...loginData,
                email: e.target.value,
              })
            }
          />
          <br />
          <br />

          <input
            type="password"
            placeholder="Enter Password"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({
                ...loginData,
                password: e.target.value,
              })
            }
          />
          <br />
          <br />

          <button type="submit">Login</button>
        </form>
      ) : (
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Enter Name"
            value={signupData.name}
            onChange={(e) =>
              setSignupData({
                ...signupData,
                name: e.target.value,
              })
            }
          />
          <br />
          <br />

          <input
            type="email"
            placeholder="Enter Email"
            value={signupData.email}
            onChange={(e) =>
              setSignupData({
                ...signupData,
                email: e.target.value,
              })
            }
          />
          <br />
          <br />

          <input
            type="password"
            placeholder="Enter Password"
            value={signupData.password}
            onChange={(e) =>
              setSignupData({
                ...signupData,
                password: e.target.value,
              })
            }
          />
          <br />
          <br />

          <button type="submit">Sign Up</button>
        </form>
      )}

      <br />

      <button onClick={() => setIsLogin(!isLogin)}>
        {isLogin
          ? "Create New Account"
          : "Already Have an Account? Login"}
      </button>
    </div>
  );
}

export default Login;