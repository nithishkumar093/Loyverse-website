import React, { useState } from 'react';

const EmployeePickerPopover = ({ selectedEmployeeIds, onApply, onClose }) => {
  const [isAllSelected, setIsAllSelected] = useState(selectedEmployeeIds.includes('all'));

  const toggleAll = () => {
    setIsAllSelected(!isAllSelected);
  };

  return (
    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded shadow-2xl border border-gray-200 py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="max-h-64 overflow-y-auto custom-scrollbar">
        {/* All Employees Option */}
        <div 
          onClick={toggleAll}
          className="flex items-center px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors group"
        >
          <div className={`w-4 h-4 rounded-sm border flex items-center justify-center mr-3 transition-colors ${
            isAllSelected ? 'bg-[#4caf50] border-[#4caf50]' : 'border-gray-300 bg-white'
          }`}>
            {isAllSelected && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none" stroke="white" strokeWidth="2">
                <path d="M1 4L4 7L9 1" />
              </svg>
            )}
          </div>
          <span className={`text-[15px] ${isAllSelected ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
            All employees
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-2 border-t border-gray-50 flex items-center justify-end gap-1 text-[13px] font-bold uppercase tracking-wide">
        <button 
          onClick={onClose}
          className="px-4 py-2 text-gray-500 hover:text-gray-700 transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={() => onApply(isAllSelected ? ['all'] : [])}
          className="px-4 py-2 text-[#4caf50] hover:bg-green-50 rounded transition-colors"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default EmployeePickerPopover;
