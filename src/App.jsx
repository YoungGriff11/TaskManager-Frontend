import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Tasks from "./pages/Tasks";

function App() {
  const [token, setToken] = useState(localStorage.getItem("jwt") || null);

  useEffect(() => {
    setToken(localStorage.getItem("jwt"));
  }, []);

  const login = (newToken) => {
    localStorage.setItem("jwt", newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("jwt");
    setToken(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={token ? <Navigate to="/" /> : <Login login={login} />} />
        <Route path="/" element={token ? <Tasks token={token} logout={logout} /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to={token ? "/" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;