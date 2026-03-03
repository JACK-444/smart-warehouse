import React, { useState } from 'react';
import { 
  LayoutDashboard, Box, PlusCircle, Scan, 
  BarChart3, Settings, Bell, User, Search, 
  Package, AlertTriangle, CheckCircle 
} from 'lucide-react';

// Import your custom components
import Inventory from './components/Inventory';
import AddProduct from './components/AddProduct';

// Sidebar Item Component
const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
      active 
      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </div>
);

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  // State: This is your local database
  const [inventoryList, setInventoryList] = useState([
    { id: 'SKU-101', name: 'Industrial Sensor', category: 'Electronics', qty: 45, rack: 'A-01-04', status: 'In Stock' },
    { id: 'SKU-102', name: 'Hydraulic Press', category: 'Machinery', qty: 3, rack: 'B-12-01', status: 'Low Stock' },
    { id: 'SKU-103', name: 'Steel Cables', category: 'Hardware', qty: 120, rack: 'C-04-09', status: 'In Stock' },
  ]);

  // Function: Add new product
  const handleAddProduct = (newProduct) => {
    const formattedProduct = {
      id: newProduct.sku,
      name: newProduct.name,
      category: newProduct.category || 'General',
      qty: Number(newProduct.quantity),
      rack: newProduct.location || 'N/A',
      status: Number(newProduct.quantity) < 10 ? 'Low Stock' : 'In Stock'
    };
    
    setInventoryList([...inventoryList, formattedProduct]);
    setActivePage('inventory'); 
  };

  // Function: Delete product
  const handleDeleteProduct = (id) => {
    setInventoryList(inventoryList.filter(item => item.id !== id));
  };

  const renderPage = () => {
    switch(activePage) {
      case 'dashboard':
        return <DashboardHome inventoryCount={inventoryList.length} />;
      case 'inventory':
        return <Inventory data={inventoryList} onDelete={handleDeleteProduct} />; 
      case 'add-product':
        return <AddProduct onAdd={handleAddProduct} />;
      default:
        return <DashboardHome inventoryCount={inventoryList.length} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900">
      <aside className="w-72 bg-slate-900 text-white p-6 flex flex-col hidden lg:flex shadow-2xl">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-xl">W</div>
          <span className="text-xl font-bold tracking-tight text-white">SmartWare</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activePage === 'dashboard'} onClick={() => setActivePage('dashboard')} />
          <SidebarItem icon={Box} label="Inventory" active={activePage === 'inventory'} onClick={() => setActivePage('inventory')} />
          <SidebarItem icon={PlusCircle} label="Add Product" active={activePage === 'add-product'} onClick={() => setActivePage('add-product')} />
          <SidebarItem icon={Scan} label="Scan Item" />
          <SidebarItem icon={BarChart3} label="Reports" />
          <SidebarItem icon={Settings} label="Settings" />
        </nav>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-slate-200 h-20 flex items-center justify-between px-8 shrink-0">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Search..." className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none" />
          </div>
          <div className="flex items-center gap-3">
             <div className="text-right">
                <p className="text-sm font-bold text-slate-700">Alex Miller</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Manager</p>
             </div>
             <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><User size={20} /></div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

const DashboardHome = ({ inventoryCount }) => (
  <div className="p-8 space-y-8 animate-in fade-in duration-500">
    <h1 className="text-2xl font-bold text-slate-800">Operational Dashboard</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total Products" value={inventoryCount} trend="+2.5%" icon={Package} colorClass="bg-blue-50 text-blue-600" />
      <StatCard title="Low Stock" value="28" trend="Urgent" icon={AlertTriangle} colorClass="bg-red-50 text-red-600" />
      <StatCard title="Activity" value="3,120" trend="High" icon={Scan} colorClass="bg-amber-50 text-amber-600" />
      <StatCard title="Health" value="98%" trend="Optimal" icon={CheckCircle} colorClass="bg-emerald-50 text-emerald-600" />
    </div>
  </div>
);

const StatCard = ({ title, value, trend, icon: Icon, colorClass }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</p>
        <h4 className="text-3xl font-bold text-slate-800 mt-2">{value}</h4>
      </div>
      <div className={`p-3 rounded-xl ${colorClass}`}><Icon size={22} /></div>
    </div>
    <div className="mt-4 text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded w-fit border border-slate-100">{trend}</div>
  </div>
);