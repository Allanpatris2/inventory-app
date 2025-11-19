import React, { useState } from "react";
import AdminLogin from "./components/AdminLogin";
import InventoryApp from "./InventoryApp";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const confirmLogout = () => setShowLogoutModal(true);
  const cancelLogout = () => setShowLogoutModal(false);

  const handleLogout = () => {
    setShowLogoutModal(false);
    setIsFading(true);

    setTimeout(() => {
      setIsLoggedIn(false);
      setIsFading(false);
    }, 500);
  };

  return (
    <div style={styles.background}>
      {/* Fade Animated Main Content */}
      <div
        style={{
          ...styles.fadeContainer,
          animation: isFading ? "fadeOut 0.5s ease-out" : "fadeSlide 0.7s ease-out",
        }}
      >
        {!isLoggedIn ? (
          <AdminLogin onLoginSuccess={() => setIsLoggedIn(true)} />
        ) : (
          <InventoryApp onLogout={confirmLogout} />
        )}
      </div>

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalBox}>
            <h3 style={{ marginBottom: "15px" }}>Confirm Logout</h3>
            <p style={{ marginBottom: "20px" }}>Are you sure you want to log out?</p>

            <div style={styles.modalButtons}>
              <button onClick={cancelLogout} style={styles.cancelBtn}>Cancel</button>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  background: {
    minHeight: "100vh",
    backgroundImage: "url('/assets/background.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "30px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  fadeContainer: {
    width: "100%",
    maxWidth: "700px",
  },

  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    animation: "fadeIn 0.3s ease-in-out",
    zIndex: 999,
  },

  modalBox: {
    background: "white",
    padding: "25px",
    width: "350px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
    animation: "scaleIn 0.3s ease",
  },

  modalButtons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },

  cancelBtn: {
    padding: "10px 20px",
    backgroundColor: "#ccc",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    width: "45%",
  },

  logoutBtn: {
    padding: "10px 20px",
    backgroundColor: "#E74C3C",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    width: "45%",
  },
};
