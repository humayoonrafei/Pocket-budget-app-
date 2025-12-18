import React from 'react';

const PaymentModal = ({ onConfirm, onCancel, customPayAmount, setCustomPayAmount }) => (
  <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-indigo-950/40 backdrop-blur-md">
    <div className="bg-white rounded-[40px] p-8 w-full max-w-xs shadow-2xl">
      <h3 className="text-2xl font-black mb-8">Log Bill Pay</h3>
      <input type="number" value={customPayAmount} onChange={(e) => setCustomPayAmount(e.target.value)} className="w-full text-4xl font-black border-b-4 outline-none mb-8" />
      <button onClick={onConfirm} className="w-full py-5 bg-indigo-600 text-white rounded-[24px] font-black uppercase tracking-widest">Confirm</button>
      <button onClick={onCancel} className="w-full mt-2 text-slate-400 font-bold">Cancel</button>
    </div>
  </div>
);

export default PaymentModal;