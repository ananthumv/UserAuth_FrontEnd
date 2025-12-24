import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import Welcome from "./components/Welcome";
import NotFound from "./components/NotFound";
import { useSelector } from "react-redux";

function App() {
  const { token } = useSelector(state => state.auth);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={token ? "/welcome" : "/login"} />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/welcome" element={token ? <Welcome /> : <Navigate to="/login" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
