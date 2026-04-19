
import _React, { useState } from 'react';
import { BarcodeScanner } from './components/BarcodeScanner';
import './App.css';

function App() {
  const [history, setHistory] = useState<any[]>([]);

  const handleScanComplete = (result: any) => {
    console.log('Escaneo guardado:', result);
    setHistory(prev => [result.data, ...prev].slice(0, 10));
  };

  return (
    <div className="App">
      <h1>📱 Lector de Código de Barras - Samsung A53 5G</h1>
      <BarcodeScanner onScanComplete={handleScanComplete} />
      
      {history.length > 0 && (
        <div className="history">
          <h3>📜 Historial reciente:</h3>
          <ul>
            {history.map((item, idx) => (
              <li key={idx}>
                {item.barcode} - {new Date(item.scannedAt).toLocaleTimeString()}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;