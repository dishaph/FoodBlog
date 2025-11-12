import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

const AuthRouteProtection = (WrappedComponent) => {
  const ProtectedComponent = (props) => {
    const user = useSelector((state) => state.auth.user);
    const [redirect, setRedirect] = useState(false);

    useEffect(() => {
      let timer;
      if (!user) {
       timer = setTimeout(() => {
          setRedirect(true);}, 1000);}

    return () => {
      if (timer) {
        clearTimeout(timer);
      }};}, [user]);

    if (!user) {
      return redirect ? (
        <Navigate to="/login" replace />
      ) : (
        <h2 style={{ textAlign: "center", marginTop: "2rem" }}>
          Please login first to continue...
        </h2>
      );
    }
    return <WrappedComponent {...props} />;
  };
  return ProtectedComponent;
};
export default AuthRouteProtection;