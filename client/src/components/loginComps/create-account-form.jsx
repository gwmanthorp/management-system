import React, { useState } from 'react';
import accounts from "../../scripts/accounts"; // Import the accounts module
import CustomButton from '../custom-button';
import TextInput from '../text-input';
import { useNavigate } from "react-router-dom";


const CreateAccountForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmUsername, setConfirmUsername] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate();

    const [validationErrors, setValidationErrors] = useState([]); // Client-side validation errors
    const [serverError, setServerError] = useState(""); // Server-related errors

    const validateForm = () => {
        const newErrors = [];
        
        // Check if usernames match
        if (username !== confirmUsername) {
        newErrors.push("Usernames do not match.");
        }

        // Check if username follows the required format
        const usernamePattern = /^[a-zA-Z0-9._%+-]+@make-it-all\.co\.uk$/; // Regex for username format
        if (!usernamePattern.test(username)) {
        newErrors.push("Email must be in the format: username@make-it-all.co.uk");
        }

        // Check if passwords match
        if (password !== confirmPassword) {
        newErrors.push("Passwords do not match.");
        }

        //check password is strong (min 6 chars, 1 number, 1 special char)
        if (password.length < 6) {
            newErrors.push("Password must be at least 6 characters long.");
        }
        if (!/[0-9]/.test(password)) {
            newErrors.push("Password must include at least one number.");
        }
        if (!/[!@#$£%^&*(),.?":{}|<>]/.test(password)) {
            newErrors.push("Password must include at least one special character.");
        }

        setValidationErrors(newErrors);
        return newErrors.length === 0;
    };



    const handleSubmit = async (e) => {
        e.preventDefault();
        // Clear previous errors
        setValidationErrors([]);
        setServerError("");

        if (!validateForm()) {
        return; // If validation fails, stop submission
        }

        try {
            // Check if the username is unique
            const isUnique = await accounts.isUsernameUnique(username);
            if (!isUnique) {
                setValidationErrors((prev) => [...prev, "Email already registered."]);
                return;
            }

            // Add the new user
            const success = await accounts.addUser(username, password, "user"); // Assuming "user" is the default level
            if (success) {
                navigate("/login"); // Navigate to login page after account creation
            } else {
                setServerError("Failed to create account. Please try again.");
            }
        } catch (error) {
            setServerError("An unexpected error occurred. Please try again.");
        } 
    };

    return (
        <div>
            {/* Display the first validation error */}
            {validationErrors.length > 0 && (
            <div>
                <p style={{ color: "red" }}>
                    {validationErrors[0]} {/* Show only the first error */}
                </p>
            </div>
        )}

        {/* Display server error */}
        {serverError && <p style={{ color: "red" }}>{serverError}</p>}
            <form>
                <TextInput placeholder="Email" type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
                <TextInput placeholder="Confirm Email" type="text" value={confirmUsername} onChange={(e) => setConfirmUsername(e.target.value)} />
                <TextInput placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <TextInput placeholder="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                <CustomButton text="Create Account" onClick={handleSubmit} />
            </form>
        </div>
    );
};

export default CreateAccountForm;

