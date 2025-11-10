import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

const AuthRouteProtection = (WrappedComponent) => {
  const ProtectedComponent = (props) => {
    const user = useSelector((state) => state.auth.user);
    console.log("Auth protection ",user);
    const [redirect, setRedirect] = useState(false);

    useEffect(() => {
      // 1. Declare timer variable here
      let timer;
      if (!user) {
       timer = setTimeout(() => {
          setRedirect(true);
        }, 1000);
      }
    // 2. Return the cleanup function
    return () => {
      // This runs if the component unmounts or before the effect runs again.
      if (timer) {
        clearTimeout(timer); // 3. Cancel the side effect (the timeout)
      }
    };
  }, [user]);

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
