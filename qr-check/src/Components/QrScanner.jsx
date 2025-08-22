import React, { useEffect, useRef } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function QrScanner({ onScan }) {
  const qrboxRef = useRef(null);

  useEffect(() => {
    const scannerId = "reader";
    const qrCodeScanner = new Html5QrcodeScanner(
      scannerId,
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
      },
      false
    );

    const onScanSuccess = (decodedText) => {
      // Detenemos el escáner para evitar lecturas continuas
      qrCodeScanner
        .clear()
        .then(() => {
          onScan(decodedText);
        })
        .catch((error) => {
          console.error("Failed to clear scanner: ", error);
        });
    };

    const onScanFailure = (errorMessage) => {
      // Ignorar errores de escaneo
      //console.warn("QR Code scan error:", errorMessage);
    };

    qrCodeScanner.render(onScanSuccess, onScanFailure);

    // Función de limpieza para detener el escáner al desmontar el componente
    return () => {
      // Usar try-catch para manejar errores de limpieza
      try {
        qrCodeScanner.clear();
      } catch (error) {
        console.error("Error clearing the scanner on unmount:", error);
      }
    };
  }, [onScan]);

  return (
    <div className="flex flex-col items-center p-4">
      <h2 className="text-xl font-semibold mb-4">
        Apunta la cámara al código QR
      </h2>
      <div
        id="reader"
        ref={qrboxRef}
        className="w-80 h-80 border-2 border-gray-400 rounded-lg overflow-hidden"
      ></div>
    </div>
  );
}
