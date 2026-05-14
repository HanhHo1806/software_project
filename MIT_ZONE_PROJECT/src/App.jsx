import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { BrowserRouter, Routes } from "react-router-dom";
import renderRoutes from "./pages/Routes";
import { hydrateFromStorage, logout } from "./store/authSlice";


function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(hydrateFromStorage());
    const onUnauthorized = () => dispatch(logout());
    window.addEventListener("mitzone:unauthorized", onUnauthorized);
    return () => window.removeEventListener("mitzone:unauthorized", onUnauthorized);
  }, [dispatch]);


  return (
    <>
      <BrowserRouter>
        <Routes>
          {renderRoutes()}
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
