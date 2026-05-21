import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { BrowserRouter, Routes, useNavigate } from "react-router-dom";
import renderRoutes from "./pages/Routes";
import { hydrateFromStorage, logout } from "./store/authSlice";

function AuthListener() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(hydrateFromStorage());
    const onUnauthorized = () => {
      dispatch(logout());
      navigate("/login", { replace: true });
    };
    window.addEventListener("mitzone:unauthorized", onUnauthorized);
    return () => window.removeEventListener("mitzone:unauthorized", onUnauthorized);
  }, [dispatch, navigate]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <AuthListener />
      <Routes>
        {renderRoutes()}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
