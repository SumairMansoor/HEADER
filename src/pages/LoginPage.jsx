import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }
    const validEmail = import.meta.env.VITE_LOGIN_EMAIL;
    const validPassword = import.meta.env.VITE_LOGIN_PASSWORD;
    if (email !== validEmail || password !== validPassword) {
      alert("Invalid Email or Password");
      return;
    }
    localStorage.setItem("token", "user_logged_in");
    alert(`Welcome ${email}`);
    navigate("/resources");
  };

  return (
    <div className="login-container">
      <h1>Login Page</h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default LoginPage;
