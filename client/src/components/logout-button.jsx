import CustomButton from "./custom-button";
import React from "react";
import "./styles/logout-button.css"


const LogoutButton = ({ logoutHandler }) => {
    return (
        <CustomButton text="Log Out" onClick={logoutHandler}/>
    );
};

export default LogoutButton
