import React from 'react';

export default function Customer({ orders }) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-black mb-4">Active Orders</h2>
      {orders.length === 0 ? (
        <p className="text-slate-400 font-black uppercase text-xs">No active orders</p>
      ) : orders.map(order => (
        <div key={order.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-black">{order.name}</h3>
          <p className="text-xs text-slate-500">Status: {order.status}</p>
          {order.video && <video src={order.video} controls className="mt-2 w-full rounded-xl" />}
        </div>
      ))}
    </div>
  );
}
