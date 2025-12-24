import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import styles from "./Welcome.styles";

const Welcome = () => {
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Welcome, {user}</h2>
      <button
        style={styles.button}
        onMouseOver={e => (e.currentTarget.style.backgroundColor = "#d9363e")}
        onMouseOut={e => (e.currentTarget.style.backgroundColor = "#ff4d4f")}
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default Welcome;
