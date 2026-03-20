import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [multiplier, setMultiplier] = useState(1.0);
  const [running, setRunning] = useState(false);
  const [crashed, setCrashed] = useState(false);
  const [cashedOut, setCashedOut] = useState(false);

  useEffect(() => {
    let interval;

    if (running && !crashed) {
      interval = setInterval(() => {
        setMultiplier((prev) => {
          const next = prev + 0.06;

          if (Math.random() < 0.015 * next) {
            setCrashed(true);
            setRunning(false);
          }

          return next;
        });
      }, 110);
    }

    return () => clearInterval(interval);
  }, [running, crashed]);

  const start = () => {
    setMultiplier(1.0);
    setCrashed(false);
    setCashedOut(false);
    setRunning(true);
  };

  const cashOut = () => {
    if (running && !crashed) {
      setCashedOut(true);
      setRunning(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center"
    }}>

      <h1 style={{ color: "#00ff88", fontSize: "34px" }}>
        ✈ SYNERGOS FLIGHT VIP
      </h1>

      <p style={{ color: "#aaa" }}>Private VIP Demo Experience</p>

      <h2 style={{ fontSize: "60px", margin: "20px 0" }}>
        {multiplier.toFixed(2)}x
      </h2>

      <div style={{ height: "120px" }}>
        <motion.div
          animate={{ x: running ? 220 : 0 }}
          transition={{ duration: 1.8 }}
          style={{ fontSize: "50px" }}
        >
          ✈️
        </motion.div>
      </div>

      {crashed && <p style={{ color: "red" }}>💥 Flight Crashed</p>}
      {cashedOut && <p style={{ color: "#00ff88" }}>✅ Cashed Out</p>}

      <div style={{ marginTop: "20px" }}>
        <button onClick={start} style={{ marginRight: "10px" }}>
          Start
        </button>
        <button onClick={cashOut}>Cash Out</button>
      </div>

      <p style={{ marginTop: "30px", fontSize: "12px", color: "#555" }}>
        SYNERGOS FLIGHT VIP • PRIVATE DEMO
      </p>
    </div>
  );
}
