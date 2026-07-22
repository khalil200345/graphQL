import { useLayoutEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { isTokenValid, removeStoredToken } from "./token";

function AuthRouteSync() {
  const location = useLocation();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    const token = localStorage.getItem("token");
    const hasValidToken = isTokenValid(token);

    if (token && !hasValidToken) {
      removeStoredToken();
    }

    if (hasValidToken && location.pathname === "/") {
      navigate("/profile", { replace: true });
      return;
    }

    if (!hasValidToken && location.pathname === "/profile") {
      navigate("/", { replace: true });
    }
  }, [location.pathname, navigate]);

  return null;
}

export default AuthRouteSync;
