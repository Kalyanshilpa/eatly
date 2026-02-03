import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Customer from './pages/Customer';
import Restaurant from './pages/Restaurant';

// Default initial menu items
const INITIAL_MENU = [
  { id: 1, name: "Truffle Ribeye", price: 34.0, calories: 850, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80" },
  { id: 2, name: "Poke Bowl", price: 18.5, calories: 420, img: "https://images.unsplash.com/photo-1546069901-5ec6a7ad9088?w=400&q=80" },
  { id: 3, name: "Wild Risotto", price: 22.0, calories: 510, img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80" },
];

export default function App() {
  const [view, setView] = useState('home');
  const [menuItems, setMenuItems] = useState(INITIAL_MENU);
  const [orders, setOrders] = useState([]);
  const [tempFiles, setTempFiles] = useState({});

  // Update order status
  const updateStatus = (id, status, step) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status, step } : o));
  };

  // Delete order
  const deleteOrder = (id) => {
    setOrders(orders.filter(o => o.id !== id));
  };

  // Menu actions
  const deleteMenuItem = (id) => setMenuItems(menuItems.filter(item => item.id !== id));
  const updateMenuPrice = (id, price) => setMenuItems(menuItems.map(item => item.id === id ? { ...item, price: parseFloat(price) || 0 } : item));

  // Video actions
  const handleVideoFileChange = (orderId, e) => {
    const file = e.target.files[0];
    if (file) setTempFiles(prev => ({ ...prev, [orderId]: file }));
  };
  const submitVideoToCustomer = (orderId) => {
    const file = tempFiles[orderId];
    if (!file) return;
    const videoUrl = URL.createObjectURL(file);
    setOrders(orders.map(o => o.id === orderId ? { ...o, video: videoUrl } : o));
    const newTemp = { ...tempFiles };
    delete newTemp[orderId];
    setTempFiles(newTemp);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar view={view} setView={setView} />

      <main className="p-6 max-w-7xl mx-auto">
        {view === 'home' && <Home menuItems={menuItems} setOrders={setOrders} setView={setView} />}
        {view === 'customer' && <Customer orders={orders} />}
        {view === 'restaurant' && (
          <Restaurant
            menuItems={menuItems}
            deleteMenuItem={deleteMenuItem}
            updateMenuPrice={updateMenuPrice}
            orders={orders}
            updateStatus={updateStatus}
            handleVideoFileChange={handleVideoFileChange}
            submitVideoToCustomer={submitVideoToCustomer}
            tempFiles={tempFiles}
            deleteOrder={deleteOrder}
          />
        )}
      </main>
    </div>
  );
}
