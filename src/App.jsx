import { useState, useEffect } from "react";

function App() {
  // 1️⃣ Coordinate state variables
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [isTracking, setIsTracking] = useState(true);

  // 2️⃣ Event handler for mouse movement
  const handleMouseMove = (event) => {
    setMouseX(event.clientX);
    setMouseY(event.clientY);
  };

  // 3️⃣ useEffect for event subscription + cleanup
  useEffect(() => {
    if (isTracking) {
      window.addEventListener("mousemove", handleMouseMove);
      console.log("✅ Mouse tracking started");

      // Cleanup function (teardown)
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        console.log("🧹 Mouse tracking stopped (cleanup)");
      };
    }
  }, [isTracking]); // Re-run effect when isTracking changes

  // 4️⃣ Toggle tracking on/off
  const toggleTracking = () => {
    setIsTracking((prev) => !prev);
  };

  return (
    <div style={styles.container}>
      <h1>🖱️ Mouse Position Tracker</h1>
      <button onClick={toggleTracking} style={styles.button}>
        {isTracking ? "Stop Tracking" : "Start Tracking"}
      </button>

      {isTracking ? (
        <div style={styles.coordinates}>
          <p>
            <strong>X:</strong> {mouseX}px
          </p>
          <p>
            <strong>Y:</strong> {mouseY}px
          </p>
        </div>
      ) : (
        <p style={{ marginTop: "20px", color: "gray" }}>
          Tracking is stopped. Click the button to resume.
        </p>
      )}
    </div>
  );
}

// 🎨 Inline Styling
const styles = {
  container: {
    textAlign: "center",
    marginTop: "80px",
    fontFamily: "Arial, sans-serif",
    marginLeft:"280px",
  },
  button: {
    padding: "10px 15px",
    marginBottom: "20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  coordinates: {
    fontSize: "18px",
    backgroundColor: "#f4f4f4",
    display: "inline-block",
    padding: "15px 25px",
    borderRadius: "8px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
  },
};

export default App;
