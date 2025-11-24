import React from "react";
import PayloadForm from "./components/PayloadForm";
import HealthStatus from "./components/HealthStatus";
import Benchmark from "./components/Benchmark";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>QRMF-X Frontend</h1>

      <HealthStatus />
      <Benchmark />

      <hr />

      <PayloadForm />
    </div>
  );
}

export default App;
