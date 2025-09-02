import React from "react";
import { Link } from "react-router-dom";
import CreateAccountForm from "../components/loginComps/create-account-form";
import "../App.css";
import logoImage from "../assets/makeItAllLogo.webp"
import './styles/login-page.css';

function CreateAccount() {
  return (
    <div className="login-page-wrapper">
      <img className="logo-image" src={logoImage} alt="Company Logo" />
      <div className ="form-wrapper">
        <h4>Sign Up With Email</h4>
        <p>Sign up to  organise your projects, collaborate with your team, and transform your ideas into actionable plans.</p>
        <CreateAccountForm />
        <Link className="link" to="/login">Go Back To Login</Link>
      </div>
    </div>
  );
}

export default CreateAccount;
