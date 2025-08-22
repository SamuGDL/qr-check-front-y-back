export default function StatusDisplay({ onReset, scanData, message }) {
  return (
    <div className="flex justify-center items-center h-screen bg-amber-100">
      <div className="p-3 max-w-lg flex flex-col justify-center items-center">
        <div className="bg-amber-300 rounded-lg p-3 m-2 w-full text-center">
          <h3>Datos Obtenidos</h3>
          <div className="my-5">
            <p className="my-5 font-bold text-lg">{message}</p>
            <ul>
              {scanData &&
                Array.isArray(scanData) &&
                scanData.map((data, index) => <li key={index}>{data}</li>)}
            </ul>
          </div>
          <button className="bg-amber-500 p-3 rounded-lg" onClick={onReset}>
            Regresar al escaneo
          </button>
        </div>
      </div>
    </div>
  );
}
