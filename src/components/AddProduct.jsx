import React, { useState } from 'react';
import { Save, Package, Hash, Navigation, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function AddProduct({ onAdd }) {
  const [formData, setFormData] = useState({ name: '', sku: '', quantity: '', location: '', category: 'Electronics' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.sku) return alert("Please fill Name and SKU");
    onAdd(formData);
    alert("Product Registered Successfully!");
  };

  return (
    <div className="p-8 max-w-4xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold mb-8">Add New Product</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border shadow-sm space-y-6">
          <input placeholder="Product Name" className="w-full p-4 bg-slate-50 border rounded-xl outline-none" onChange={(e) => setFormData({...formData, name: e.target.value})} />
          <input placeholder="SKU ID (Barcode)" className="w-full p-4 bg-slate-50 border rounded-xl outline-none" onChange={(e) => setFormData({...formData, sku: e.target.value})} />
          <input placeholder="Starting Quantity" type="number" className="w-full p-4 bg-slate-50 border rounded-xl outline-none" onChange={(e) => setFormData({...formData, quantity: e.target.value})} />
          <button onClick={handleSubmit} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
            <Save size={18} /> Register Product
          </button>
        </div>
        <div className="bg-white p-8 rounded-2xl border shadow-sm flex flex-col items-center">
           <QrCode className="text-slate-300 mb-4" />
           <p className="text-[10px] font-bold text-slate-400 uppercase mb-4 tracking-widest">Live QR Label</p>
           {formData.sku ? <QRCodeSVG value={formData.sku} size={150} /> : <div className="w-[150px] h-[150px] bg-slate-50 rounded border-2 border-dashed border-slate-200" />}
        </div>
      </div>
    </div>
  );
}