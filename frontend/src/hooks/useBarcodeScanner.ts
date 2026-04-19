import { useState, useCallback, useRef } from 'react';
import { BrowserMultiFormatReader, Result, NotFoundException } from '@zxing/library';

export const useBarcodeScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);

  const startScanning = useCallback(async (videoElementId: string) => {
    setError(null);
    setScanning(true);
    
    const codeReader = new BrowserMultiFormatReader();
    codeReaderRef.current = codeReader;
    
    try {
      await codeReader.decodeFromVideoDevice( null, videoElementId, (result: Result | null, err: any) => {
        if (result) {
          setLastResult(result.getText());
          setScanning(false);
          codeReader.reset();
        }
        if (err && !(err instanceof NotFoundException)) {
          setError(err.message);
        }
      });
    } catch (err) {
      setError('Error accessing camera: ' + (err as Error).message);
      setScanning(false);
    }
  }, []);

  const stopScanning = useCallback(() => {
    if (codeReaderRef.current) {
      codeReaderRef.current.reset();
      codeReaderRef.current = null;
    }
    setScanning(false);
  }, []);

  return { startScanning, stopScanning, scanning, lastResult, error };
};
// cambiar   null por undefined dava un error en la versison  original en la  linea 18