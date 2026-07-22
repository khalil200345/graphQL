import { useCallback, useEffect, useLayoutEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { isTokenValid, onAuthChange, removeStoredToken } from "./token";

function AuthRouteSync() {
  const location = useLocation();
  const navigate = useNavigate();

  const syncRouteWithAuth = useCallback(() => {
    const token = localStorage.getItem("token");
    const hasValidToken = isTokenValid(token);
    const pathname = window.location.pathname;

    if (token && !hasValidToken) {
      removeStoredToken();
    }

    if (hasValidToken && pathname === "/") {
      navigate("/profile", { replace: true });
      return;
    }

    if (!hasValidToken && pathname === "/profile") {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  useLayoutEffect(() => {
    syncRouteWithAuth();
  }, [location.pathname, syncRouteWithAuth]);

  useEffect(() => {
    const handlePageShow = () => {
      syncRouteWithAuth();
    };

    const removeAuthListener = onAuthChange(syncRouteWithAuth);
    window.addEventListener("popstate", syncRouteWithAuth);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      removeAuthListener();
      window.removeEventListener("popstate", syncRouteWithAuth);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [syncRouteWithAuth]);

  return null;
}

export default AuthRouteSync;
