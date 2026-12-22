import React from "react";
import { Navigate } from "react-router";

// Guards everything under App's "/NBAAuditor/*" route: without a token the
// user goes back to the login page.
const PrivateRoute = ({ children }) => {
  const token = JSON.parse(localStorage.getItem("token"));
  return token ? children : <Navigate to="/" replace />;
};
export default PrivateRoute;
