import React from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const PrivateRoute = ({ element, isPublic = false, minimumLevel = "u", isInvalidUrl = false}) => {
  const { isLoggedIn, level } = useUser();

  let homeRoute;
  switch (level) {
    case 'u':
      homeRoute = "/tasks";
      break;
    case 'm':
      homeRoute = "/dashboard";
      break;
    default:
      homeRoute = "/login";
  }

  // Check the conditions for redirection
  if (isInvalidUrl) {
    return <Navigate to={homeRoute} replace />;
  }

  if (isPublic && isLoggedIn) {
    return <Navigate to={homeRoute} replace />;
  }
  
  if (!isLoggedIn && !isPublic) {
    return <Navigate to="/login" replace />;
  }

  if (minimumLevel === "m" && level === "u") {
    return <Navigate to={homeRoute} replace />;
  }

  // Render the actual route component if all checks pass
  return element;
};

export default PrivateRoute;
