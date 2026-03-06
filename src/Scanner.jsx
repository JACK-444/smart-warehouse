import React, { useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function Scanner({ onScanSuccess }) {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", { 
      fps: 10, 
      qrbox: { width: 250, height: 250 } 
    });

    scanner.render((decodedText) => {
      onScanSuccess(decodedText);
      scanner.clear(); // Stop scanning after success
    }, (error) => {
      // Handle scan errors silently
    });

    return () => scanner.clear();
  }, []);

  return (
    <div className="p-8 flex flex-col items-center animate-in fade-in">
      <h2 className="text-2xl font-bold mb-6">Scan Product SKU</h2>
      <div id="reader" className="w-full max-w-md border-2 border-dashed border-slate-200 rounded-2xl overflow-hidden"></div>
      <p className="mt-4 text-slate-400 text-sm">Align the QR code within the frame</p>
    </div>
  );
}