import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from '../context/UserContext';
import LoginForm from "../components/loginComps/login-form";
import './styles/login-page.css';
import "../App.css"
import logoImage from "../assets/make-it-all-logo.webp"

const LoginPage = () => {
  const { login } = useUser();
  const navigate = useNavigate();

  const handleLogin = (username, level) => {
    login(username, level);
    navigate('/');
  }

  return (
    <div className="login-page-wrapper">
      <img className="logo-image" src={logoImage} alt="Company Logo" />
      <div className="form-wrapper">
        <h4>Sign In With Email</h4>
        <p>Sign in to organise your projects, collaborate with your team, and transform your ideas into actionable plans.</p>
        <LoginForm onLogin={handleLogin}/>
        <Link to="/create-new-account" className="link">
          Don't have an account? Click here to register
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;

