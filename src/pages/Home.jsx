import React from 'react';
import { ShoppingCart } from 'lucide-react';

export default function Home({ menuItems, setOrders, setView }) {
  const placeOrder = (item) => {
    const newOrder = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      name: item.name,
      img: item.img,
      price: item.price,
      status: 'Ordered',
      step: 1,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      video: null
    };
    setOrders(prev => [newOrder, ...prev]);
    setView('customer');
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {menuItems.map(item => (
        <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <img src={item.img} className="w-full h-48 object-cover" alt={item.name} />
          <div className="p-4 flex-1 flex flex-col">
            <h3 className="font-black text-lg">{item.name}</h3>
            <p className="text-orange-600 font-black">${item.price.toFixed(2)}</p>
            <button
              onClick={() => placeOrder(item)}
              className="mt-auto bg-orange-600 text-white py-2 rounded-2xl font-black text-xs flex items-center justify-center gap-2"
            >
              <ShoppingCart size={14} /> Order Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
