// src/App.jsx
import { useState } from "react";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
        color: "#222",
        fontFamily: "Poppins, sans-serif",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>
        🌍 Hello World with React + Vite
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#444", marginBottom: "2rem" }}>
        Build & Deploy on <strong>Vercel</strong> effortlessly 🚀
      </p>

      <div
        style={{
          background: "white",
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          maxWidth: "320px",
          width: "100%",
        }}
      >
        <h2 style={{ marginBottom: "1rem", color: "#333" }}>
          Interactive Counter 🔢
        </h2>
        <p style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>
          Count: <strong>{count}</strong>
        </p>
        <button
          onClick={() => setCount(count + 1)}
          style={{
            background: "linear-gradient(90deg, #667eea, #764ba2)",
            border: "none",
            color: "white",
            padding: "10px 20px",
            borderRadius: "10px",
            fontSize: "1rem",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseOver={(e) => (e.target.style.opacity = "0.8")}
          onMouseOut={(e) => (e.target.style.opacity = "1")}
        >
          Increase Count
        </button>
      </div>

      <footer
        style={{
          marginTop: "3rem",
          fontSize: "0.9rem",
          color: "#555",
        }}
      >
        Made with ❤️ using React & Vite
      </footer>
    </main>
  );
}
