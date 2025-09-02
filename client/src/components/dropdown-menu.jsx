import React from 'react';

const Dropdown = ({
    label,
    options,
    onChange,
    className = '', // default className is empty
    style = {}, // default style is an empty object
    defaultOptionLabel = '',
    defaultOptionValue = '',
    selectedOption
}) => {
    const handleChange = (e) => {
        if (onChange) {
            onChange(e.target.value); // Ensure onChange is defined before calling
        }
    };

    return (
        <div>
            <label htmlFor={`${label}Dropdown`}>{label}</label>
            <select
                id={`${label}Dropdown`}
                className={className}
                style={style}
                onChange={handleChange} // Use the handleChange function
                value={selectedOption}
            >
                <option value={defaultOptionValue} style={{ fontWeight: 'bold', fontStyle: 'italic' }}>{defaultOptionLabel}</option>
                {options.map((option, index) => (
                    <option key={index} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Dropdown;
