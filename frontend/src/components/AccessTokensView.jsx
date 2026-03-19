import React, { useState, useRef, useEffect } from 'react';
import { Puzzle, Plus, Calendar as CalendarIcon } from 'lucide-react';
import DatePickerPopover from './DatePickerPopover';

const AccessTokensView = ({ currentPage, onNavigate }) => {
  const [hasExpiration, setHasExpiration] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 2, 19));
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const datePickerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
        setIsDatePickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatDate = (date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const renderEmptyState = () => (
    <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-[400px]">
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-12 flex flex-col items-center text-center max-w-2xl w-full">
        {/* Icon Circle */}
        <div className="w-40 h-40 bg-gray-50 rounded-full flex items-center justify-center mb-8">
          <Puzzle size={80} className="text-gray-300" strokeWidth={1} />
        </div>

        {/* Title */}
        <h2 className="text-[28px] font-medium text-gray-700 mb-4">Access tokens</h2>

        {/* Description */}
        <p className="text-[16px] text-gray-500 mb-10 leading-relaxed max-w-md">
          Access tokens give access to your Loyverse account via the API
        </p>

        {/* Button */}
        <button 
          onClick={() => onNavigate('create_access_token')}
          className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-8 py-3 rounded shadow-sm text-[14px] font-bold tracking-wide transition-all flex items-center gap-2 uppercase"
        >
          <Plus size={18} strokeWidth={3} />
          ADD ACCESS TOKEN
        </button>
      </div>
    </div>
  );

  const renderCreateAccessToken = () => (
    <div className="flex-1 flex flex-col items-center justify-center p-4">
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-10 flex flex-col w-full max-w-[600px]">
        {/* Icon Circle */}
        <div className="flex justify-center mb-10">
          <div className="w-24 h-24 bg-[#8d6e63] rounded-full flex items-center justify-center shadow-inner">
            <Puzzle size={48} className="text-white opacity-90" strokeWidth={1.5} />
          </div>
        </div>

        {/* Name Input */}
        <div className="mb-12">
          <input 
            type="text" 
            placeholder="Name"
            className="w-full border-b border-gray-200 py-2 text-[24px] text-gray-800 placeholder:text-gray-400 focus:border-[#4caf50] outline-none transition-all"
            autoFocus
          />
        </div>

        {/* Expiration Toggle */}
        <div className="flex items-center justify-between mb-10">
          <span className="text-[15px] text-gray-700 font-medium">Token has expiration date</span>
          <button 
            onClick={() => setHasExpiration(!hasExpiration)}
            className={`w-10 h-5 rounded-full relative transition-colors ${hasExpiration ? 'bg-[#8bc34a]' : 'bg-gray-300'}`}
          >
            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${hasExpiration ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        {/* Expiration Date Field */}
        <div className={`mb-12 relative transition-opacity ${hasExpiration ? 'opacity-100' : 'opacity-30 pointer-events-none'}`} ref={datePickerRef}>
          <label className="text-[12px] text-gray-400 block mb-1">Expiration date</label>
          <div 
            onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
            className="flex items-center border border-gray-200 rounded px-3 py-2.5 justify-between group cursor-pointer hover:border-gray-400 transition-colors h-[42px]"
          >
            <span className="text-[15px] text-gray-800 outline-none bg-transparent w-full">
              {formatDate(selectedDate)}
            </span>
            <CalendarIcon size={20} className="text-gray-400 group-hover:text-gray-600" />
          </div>

          {isDatePickerOpen && (
            <DatePickerPopover 
              selectedDate={selectedDate}
              onSelect={(date) => {
                setSelectedDate(date);
                setIsDatePickerOpen(false);
              }}
              onClose={() => setIsDatePickerOpen(false)}
            />
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-10 mt-4">
          <button 
            onClick={() => onNavigate('access_tokens')}
            className="text-[14px] font-bold text-gray-800 hover:opacity-70 transition-opacity uppercase tracking-wide"
          >
            CANCEL
          </button>
          <button 
            onClick={() => onNavigate('access_tokens')}
            className="text-[14px] font-bold text-[#8bc34a] hover:opacity-70 transition-opacity uppercase tracking-wide"
          >
            SAVE
          </button>
        </div>
      </div>
    </div>
  );

  return currentPage === 'create_access_token' ? renderCreateAccessToken() : renderEmptyState();
};

export default AccessTokensView;
