import React from 'react';

export default function OrderCard({ order, stepActions, videoUpload, tempFile }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-black text-lg">{order.name}</h3>
        <span className="text-xs text-slate-400">{order.status}</span>
      </div>

      {stepActions && (
        <div className="flex gap-2 mb-4">
          {stepActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => action.onClick(order.id, action.status, action.step)}
              className={`py-2 px-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                order.step === action.step ? action.activeClass : 'bg-slate-100 text-slate-500'
              }`}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}

      {videoUpload && (
        <div className="mt-2">
          <input
            type="file"
            accept="video/*"
            onChange={(e) => videoUpload.onChange(order.id, e)}
            className="border p-2 rounded-md"
          />
          {tempFile && (
            <button
              onClick={() => videoUpload.onSubmit(order.id)}
              className="ml-2 py-2 px-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase"
            >
              Upload Video
            </button>
          )}
        </div>
      )}

      {order.video && <video src={order.video} controls className="mt-4 w-full aspect-video rounded-xl" />}
    </div>
  );
}
