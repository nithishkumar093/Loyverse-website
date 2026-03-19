import React, { useState } from 'react';

const SessionPickerPopover = ({ sessionData, onApply, onClose }) => {
  const [selectedType, setSelectedType] = useState(sessionData.type || 'all_day');
  const [startTime, setStartTime] = useState(sessionData.start || '00:00');
  const [endTime, setEndTime] = useState(sessionData.end || '23:00');
  const [isStartDropdownOpen, setIsStartDropdownOpen] = useState(false);
  const [isEndDropdownOpen, setIsEndDropdownOpen] = useState(false);

  // Generate times from 00:00 to 23:00
  const timeOptions = Array.from({ length: 24 }, (_, i) => {
    const hour = String(i).padStart(2, '0');
    return `${hour}:00`;
  });

  const handleApply = () => {
    onApply({
      type: selectedType,
      start: startTime,
      end: endTime
    });
  };

  const TimeDropdown = ({ value, onSelect, onClose }) => (
    <div className="absolute top-full left-0 mt-1 w-full max-h-48 overflow-y-auto bg-white border border-gray-200 rounded shadow-xl z-[60] py-1 custom-scrollbar">
      {timeOptions.map((time) => (
        <div
          key={time}
          onClick={() => {
            onSelect(time);
            onClose();
          }}
          className={`px-4 py-2 text-[14px] cursor-pointer hover:bg-gray-50 transition-colors ${
            value === time ? 'text-[#4caf50] bg-gray-50 font-medium' : 'text-gray-700'
          }`}
        >
          {time}
        </div>
      ))}
    </div>
  );

  return (
    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded shadow-2xl border border-gray-200 py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
      {/* All Day Option */}
      <div 
        onClick={() => setSelectedType('all_day')}
        className="flex items-center px-4 py-4 cursor-pointer hover:bg-gray-50 transition-colors group"
      >
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 transition-colors ${
          selectedType === 'all_day' ? 'border-[#4caf50]' : 'border-gray-300'
        }`}>
          {selectedType === 'all_day' && <div className="w-2.5 h-2.5 rounded-full bg-[#4caf50]" />}
        </div>
        <span className={`text-[15px] ${selectedType === 'all_day' ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
          All day
        </span>
      </div>

      <div className="border-t border-gray-100" />

      {/* Custom Period Option */}
      <div className="px-4 py-4">
        <div 
          onClick={() => setSelectedType('custom')}
          className="flex items-center cursor-pointer group mb-4"
        >
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 transition-colors ${
            selectedType === 'custom' ? 'border-[#4caf50]' : 'border-gray-300'
          }`}>
            {selectedType === 'custom' && <div className="w-2.5 h-2.5 rounded-full bg-[#4caf50]" />}
          </div>
          <span className={`text-[15px] ${selectedType === 'custom' ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
            Custom period
          </span>
        </div>

        {selectedType === 'custom' && (
          <div className="flex gap-4 ml-8 animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="flex-1 relative">
              <label className="block text-[11px] text-gray-400 mb-0.5 uppercase tracking-wide font-bold">Start</label>
              <div 
                className="relative group/input cursor-pointer"
                onClick={() => setIsStartDropdownOpen(!isStartDropdownOpen)}
              >
                <input 
                  type="text" 
                  value={startTime}
                  readOnly
                  className="w-full text-[15px] text-gray-800 pb-1 border-b border-gray-200 outline-none focus:border-[#4caf50] transition-colors bg-transparent cursor-pointer"
                />
                <div className="absolute right-0 bottom-1.5 transition-colors text-gray-400 group-hover/input:text-gray-600">
                  <svg width="8" height="6" viewBox="0 0 8 6" fill="currentColor">
                    <path d="M4 6L0 0H8L4 6Z" />
                  </svg>
                </div>
              </div>
              {isStartDropdownOpen && (
                <TimeDropdown 
                  value={startTime} 
                  onSelect={setStartTime} 
                  onClose={() => setIsStartDropdownOpen(false)} 
                />
              )}
            </div>
            <div className="flex-1 relative">
              <label className="block text-[11px] text-gray-400 mb-0.5 uppercase tracking-wide font-bold">End</label>
              <div 
                className="relative group/input cursor-pointer"
                onClick={() => setIsEndDropdownOpen(!isEndDropdownOpen)}
              >
                <input 
                  type="text" 
                  value={endTime}
                  readOnly
                  className="w-full text-[15px] text-gray-800 pb-1 border-b border-gray-200 outline-none focus:border-[#4caf50] transition-colors bg-transparent cursor-pointer"
                />
                <div className="absolute right-0 bottom-1.5 transition-colors text-gray-400 group-hover/input:text-gray-600">
                  <svg width="8" height="6" viewBox="0 0 8 6" fill="currentColor">
                    <path d="M4 6L0 0H8L4 6Z" />
                  </svg>
                </div>
              </div>
              {isEndDropdownOpen && (
                <TimeDropdown 
                  value={endTime} 
                  onSelect={setEndTime} 
                  onClose={() => setIsEndDropdownOpen(false)} 
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="p-2 flex items-center justify-end gap-1 text-[13px] font-bold uppercase tracking-wide">
        <button 
          onClick={onClose}
          className="px-4 py-2 text-gray-500 hover:text-gray-700 transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={handleApply}
          className="px-4 py-2 text-[#4caf50] hover:bg-green-50 rounded transition-colors"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default SessionPickerPopover;
