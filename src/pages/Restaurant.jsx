import React from 'react';
import MenuCard from '../components/MenuCard';
import OrderCard from '../components/OrderCard';

export default function Restaurant({
  menuItems, deleteMenuItem, updateMenuPrice, orders,
  updateStatus, handleVideoFileChange, submitVideoToCustomer, tempFiles, deleteOrder
}) {
  return (
    <div className="space-y-10">
      {/* Menu Management */}
      <section>
        <h2 className="text-3xl font-black mb-4">Menu Management</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {menuItems.map(item => (
            <MenuCard key={item.id} item={item} editable onDelete={deleteMenuItem} onPriceChange={updateMenuPrice} />
          ))}
        </div>
      </section>

      {/* Orders */}
      <section>
        <h2 className="text-3xl font-black mb-4">Incoming Orders</h2>
        {orders.length === 0 ? (
          <p className="text-slate-400 font-black uppercase text-xs">No orders</p>
        ) : orders.map(order => (
          <OrderCard
            key={order.id}
            order={order}
            stepActions={[
              { step: 1, label: 'Preparing', status: 'Preparing', onClick: updateStatus, activeClass: 'bg-orange-600 text-white' },
              { step: 2, label: 'Ready', status: 'Ready', onClick: updateStatus, activeClass: 'bg-green-600 text-white' },
              { step: 3, label: 'Delivered', status: 'Delivered', onClick: updateStatus, activeClass: 'bg-blue-600 text-white' }
            ]}
            videoUpload={{ onChange: handleVideoFileChange, onSubmit: submitVideoToCustomer }}
            tempFile={tempFiles[order.id]}
          />
        ))}
      </section>
    </div>
  );
}
