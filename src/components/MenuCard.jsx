import React from 'react';
import { Trash2 } from 'lucide-react';

export default function MenuCard({ item, editable, onDelete, onPriceChange }) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm hover:shadow-md transition">
      <img src={item.img} className="w-16 h-16 rounded-2xl object-cover" alt={item.name} />
      <div className="flex-1">
        <h4 className="font-black text-sm text-slate-800">{item.name}</h4>
        {editable ? (
          <input
            type="number"
            value={item.price}
            onChange={(e) => onPriceChange(item.id, e.target.value)}
            className="bg-transparent border-none text-xs font-black text-orange-600 w-16"
          />
        ) : <p className="text-xs text-orange-600 font-black">${item.price.toFixed(2)}</p>}
      </div>
      {editable && (
        <button onClick={() => onDelete(item.id)} className="text-slate-300 hover:text-red-500">
          <Trash2 size={18} />
        </button>
      )}
    </div>
  );
}
