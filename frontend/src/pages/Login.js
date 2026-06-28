import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = () => {

    // Admin Login

    if (
      email.trim().toLowerCase() ===
      "admin@gmail.com" &&

      password.trim() === "admin123"
    ) {

      localStorage.setItem("role", "admin");

      navigate("/admin");

      return;
    }

    // User Login

    const users = JSON.parse(
      localStorage.getItem("users")
    ) || [];

    const validUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (!validUser) {

      alert("Invalid Credentials");

      return;
    }

    if(validUser.approved === false){

      alert("Admin Approval Pending");

      return;
    }

    localStorage.setItem("role", "user");

    localStorage.setItem(
      "loggedInEmail",
      validUser.email
    );

    // SAVE CURRENT USER

    localStorage.setItem(
      "currentUser",
      JSON.stringify(validUser)
    );

    navigate("/dashboard");
  };

  return (

    <div className="login-container">

      <div className="login-box">

        <h1>Secure File Sharing</h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <br /><br />

        <button
          onClick={() =>
            navigate("/register")
          }
          style={{
            background: "#0984e3",
            color: "white"
          }}
        >
          Create Account
        </button>

      </div>

    </div>
  );
}

export default Login;