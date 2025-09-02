import React from 'react';
import './styles/text-input.css';

const TextInput = ({  placeholder, type, value, onChange }) => {
    return (
        <div>
        <input
            type={type}
            className="usernameInput"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
        />
        </div>
    );
};

export default TextInput;

