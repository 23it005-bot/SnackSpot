import { useState } from "react";

function Login({ onLogin }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if(username && password){
      localStorage.setItem("user", username);
      onLogin(username);
    } else {
      alert("Enter credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>SnackSpot Login</h2>

        <input
          type="text"
          placeholder="Username"
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={handleSubmit}>Login</button>
      </div>
    </div>
  );
}

export default Login;