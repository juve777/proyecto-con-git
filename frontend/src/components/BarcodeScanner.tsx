import React, { useEffect, useRef } from 'react';
import { useBarcodeScanner } from '../hooks/useBarcodeScanner';
import { api } from '../services/api';

interface Props {
  onScanComplete?: (result: any) => void;
}

export const BarcodeScanner: React.FC<Props> = ({ onScanComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { startScanning, stopScanning, scanning, lastResult, error } = useBarcodeScanner();

  useEffect(() => {
    if (videoRef.current && !scanning) {
      startScanning(videoRef.current.id);
    }
    return () => {
      stopScanning();
    };
  }, [startScanning, stopScanning]);

  useEffect(() => {
    if (lastResult) {
      const sendToBackend = async () => {
        try {
          const response = await api.sendBarcode(lastResult);
          onScanComplete?.(response);
        } catch (err) {
          console.error('Error sending to backend:', err);
        }
      };
      sendToBackend();
    }
  }, [lastResult, onScanComplete]);

  return (
    <div className="scanner-container">
      <video
        id="scanner-video"
        ref={videoRef}
        style={{ width: '100%', maxWidth: '600px', border: '2px solid #333' }}
        autoPlay
        playsInline
      />
      {scanning && <p>📷 Escaneando... apunta al código de barras</p>}
      {lastResult && <p>✅ Último escaneo: {lastResult}</p>}
      {error && <p style={{ color: 'red' }}>❌ Error: {error}</p>}
    </div>
  );
};