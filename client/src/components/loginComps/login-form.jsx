import React, { useState } from "react";
import accounts from "../../scripts/accounts"; // Import the accounts module
import CustomButton from "../custom-button";
import TextInput from "../text-input";
import './styles/login-form.css'

const LoginForm = ({ onLogin }) => {
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await accounts.checkLogin(username, password);
      if (user) {
        const { username: loggedInUsername, level: userLevel } = user;
        onLogin(loggedInUsername, userLevel);
      } else {
        setError("Invalid username or password."); // Set error message if login fails
      }
    } catch (err) {
      setError(err.message); // Handle any errors from the login process
    }
  };

  return (
    <div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form>
        <TextInput
          placeholder="Username"
          className="usernameInp"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextInput
          placeholder="Password"
          className="passwordInput"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <CustomButton text="Log In" onClick={handleSubmit} />
      </form>
    </div>
  );
};

export default LoginForm;
