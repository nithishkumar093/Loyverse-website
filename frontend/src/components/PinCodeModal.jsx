import React, { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';

const PinCodeModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "PIN CODE", 
  description = "Set a PIN code for access to the Loyverse POS app to enhance the security of your account." 
}) => {
  const [pin, setPin] = useState(['', '', '', '']);

  useEffect(() => {
    if (!isOpen) {
      setPin(['', '', '', '']);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePinChange = (index, value) => {
    if (value.length > 1) return;
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`pin-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      const prevInput = document.getElementById(`pin-${index - 1}`);
      prevInput?.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-[1px]">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-[400px] p-8 mx-4 animate-in fade-in zoom-in duration-200">
        
        {/* Icon & Title */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-[#03a9f4] rounded-full flex items-center justify-center mb-4 shadow-sm">
            <Lock size={40} className="text-white" />
          </div>
          <h2 className="text-[18px] font-bold text-gray-800 tracking-wide uppercase">{title}</h2>
        </div>

        {/* PIN Inputs */}
        <div className="flex justify-center space-x-6 mb-8">
          {pin.map((digit, index) => (
            <div key={index} className="w-10">
              <input
                id={`pin-${index}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handlePinChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-full text-center text-[24px] font-medium text-gray-800 border-b-2 border-gray-300 outline-none focus:border-[#03a9f4] transition-colors bg-transparent pb-1"
                autoComplete="off"
              />
            </div>
          ))}
        </div>

        {/* Description Text */}
        <p className="text-[14px] text-gray-600 text-center leading-relaxed px-4 mb-10 font-normal">
          {description}
        </p>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-6">
          <button 
            onClick={onClose}
            className="text-[14px] font-bold text-gray-700 uppercase hover:bg-gray-50 px-3 py-2 rounded transition-colors"
          >
            CANCEL
          </button>
          <button 
            onClick={() => onConfirm(pin.join(''))}
            className="text-[14px] font-bold text-[#8bc34a] uppercase hover:bg-green-50 px-3 py-2 rounded transition-colors"
          >
            CONFIRM
          </button>
        </div>
      </div>
    </div>
  );
};

export default PinCodeModal;
