import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import LogoutButton from '../components/logout-button';
import logoImage from "../assets/make-it-all-logo.webp"
import "./styles/navbar.css"

const Navbar = () => { 
    const { level, logout } = useUser();

    return (
        <nav className="navbar navbar-expand-lg navbar-light navbar-makeitall">
            <Link className="navbar-brand" to="/"> 
                <img className="logo-image nav-logo" src={logoImage} alt="Company Logo" />
            </Link>
            <button 
                className="navbar-toggler" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#navbarNav" 
                aria-controls="navbarNav" 
                aria-expanded="false" 
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <Link className="nav-link nav-link-hover" to="/tasks">Tasks</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link nav-link-hover" to="/info">Knowledge System</Link>
                    </li>
                    {level === 'm' && ( 
                        <li className="nav-item">
                            <Link className="nav-link nav-link-hover" to="/dashboard">Dashboard</Link>
                        </li>
                    )}
                    <li className="nav-item">
                        <LogoutButton logoutHandler={logout}/>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
