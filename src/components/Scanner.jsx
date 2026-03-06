import React, { useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function Scanner({ onScanSuccess }) {
  useEffect(() => {
    // This creates the scanner instance
    const scanner = new Html5QrcodeScanner("reader", { 
      fps: 10, 
      qrbox: { width: 250, height: 250 } 
    });

    scanner.render((decodedText) => {
      onScanSuccess(decodedText);
      scanner.clear(); // Stop scanning after success to save battery
    }, (error) => {
      // Errors are common during scanning (out of focus), so we ignore them
    });

    // Cleanup: stop the camera if the user leaves the page
    return () => {
      scanner.clear().catch(error => console.error("Failed to clear scanner", error));
    };
  }, [onScanSuccess]);

  return (
    <div className="p-8 flex flex-col items-center animate-in fade-in">
      <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-2 text-slate-800 text-center">Scan Product SKU</h2>
        <p className="text-slate-500 text-center mb-6 text-sm">Align the QR code within the frame to update inventory</p>
        
        <div id="reader" className="w-full rounded-2xl overflow-hidden border-2 border-slate-100"></div>
        
        <div className="mt-6 flex items-center justify-center gap-2 text-blue-600 bg-blue-50 py-2 px-4 rounded-xl text-xs font-bold">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
          CAMERA ACTIVE
        </div>
      </div>
    </div>
  );
}