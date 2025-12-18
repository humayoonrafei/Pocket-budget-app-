import React from 'react';

const PinModal = ({ onConfirm, onCancel, title }) => {
  const [pin, setPin] = React.useState('');

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
      <div className="bg-white rounded-[32px] p-8 w-full max-w-xs shadow-2xl">
        <h3 className="text-xl font-black text-center text-slate-800 mb-2">{title}</h3>
        <input
          type="password"
          maxLength={4}
          autoFocus
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          className="w-full text-center text-4xl font-black py-2 border-b-4 outline-none"
          placeholder="••••"
        />
        <div className="grid grid-cols-2 gap-4 mt-6">
          <button onClick={onCancel} className="py-4 bg-slate-100 rounded-2xl">Back</button>
          <button onClick={() => onConfirm(pin)} className="py-4 bg-indigo-600 text-white rounded-2xl">Confirm</button>
        </div>
      </div>
    </div>
  );
};

export default PinModal;