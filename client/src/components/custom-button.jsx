import './styles/custom-button.css';

// const CustomButton = ({ text, onClick, backgroundImg }) => {
//     const buttonStyle = backgroundImg ? { backgroundImage: `url(${backgroundImg})`, color: 'white' } : {};
//     return (
//         <button className="custom-button" onClick={onClick} style={buttonStyle}>
//             {text}
//         </button>
//     );
// };

// export default CustomButton;


const CustomButton = ({ text, onClick, className = '', customStyle = {} }) => {
    return (
        <button className={`custom-button ${className}`} onClick={onClick} style={customStyle}>
            {text}
        </button>
    );
};

export default CustomButton;