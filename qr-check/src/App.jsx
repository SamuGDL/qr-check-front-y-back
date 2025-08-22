// App.jsx

import React, { useState } from "react";
import QrScanner from "./Components/QrScanner";
import Processing from "./Components/Processing";
import StatusDisplay from "./Components/StatusDisplay";

function App() {
  const [appState, setAppState] = useState("scanning");
  const [scanData, setScanData] = useState([]);
  const [resultMessage, setResultMessage] = useState("");

  const handleScan = async (data) => {
    setAppState("processing");
    setScanData((prevData) => [...prevData, data]);

    const parts = data.split("_");

    if (parts.length !== 2) {
      // Si el formato es incorrecto, muestra el mensaje de error inmediatamente
      setResultMessage("Error: Formato de QR inválido.");
      setAppState("result");
      return; // Detiene la ejecución
    }

    const [scannedCurp, scannedType] = parts;

    // Lógica para enviar los datos al servidor
    try {
      const response = await fetch("http://localhost:3001/api/asistencia", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          curp_usuario: scannedCurp,
          tipo: scannedType,
        }),
      });

      const result = await response.json();

      if (response.status === 404) {
        setResultMessage("Error: Usuario no encontrado.");
      } else if (response.ok) {
        setResultMessage(result.message);
      } else {
        setResultMessage(result.message || "Error en el servidor.");
      }
    } catch (error) {
      setResultMessage("Error al conectar con el servidor.");
      console.error("Error:", error);
    } finally {
      setAppState("result");
    }
  };

  const handleReset = () => {
    setAppState("scanning");
    setScanData([]);
    setResultMessage("");
  };

  return (
    <>
      {appState === "scanning" && <QrScanner onScan={handleScan} />}
      {appState === "processing" && <Processing />}
      {appState === "result" && (
        <StatusDisplay
          message={resultMessage}
          onReset={handleReset}
          scanData={scanData}
        />
      )}
    </>
  );
}

export default App;
