import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import PinCodeModal from './PinCodeModal';

const EmployeeListView = ({ onNavigate }) => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showRowsPerPageDropdown, setShowRowsPerPageDropdown] = useState(false);
  const [isSetPinModalOpen, setIsSetPinModalOpen] = useState(false);
  const dropdownRef = useRef(null);

  const rowOptions = [10, 20, 50, 100];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowRowsPerPageDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex-1 font-sans">
      {/* Main Content */}
      <div className="p-10">
        <div className="bg-white rounded shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] overflow-hidden">
          {/* Toolbar */}
          <div className="p-6 flex items-center justify-between">
            <button 
              onClick={() => setIsSetPinModalOpen(true)}
              className="bg-[#8bc34a] text-white px-4 py-2 rounded text-[14px] font-medium uppercase shadow-sm hover:bg-[#7cb342] transition-colors flex items-center"
            >
              <span className="text-[20px] mr-2 font-light">+</span> ADD EMPLOYEE
            </button>
            <button className="text-gray-500 hover:text-gray-700 p-2">
              <Search size={22} strokeWidth={2.5} />
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-6 py-4 w-12">
                    <div className="w-[18px] h-[18px] border-2 border-gray-300 rounded-sm"></div>
                  </th>
                  <th className="px-6 py-4 text-[13px] font-medium text-gray-800">Name</th>
                  <th className="px-6 py-4 text-[13px] font-medium text-gray-800">Email</th>
                  <th className="px-6 py-4 text-[13px] font-medium text-gray-800">Phone</th>
                  <th className="px-6 py-4 text-[13px] font-medium text-gray-800">Role</th>
                </tr>
              </thead>
              <tbody>
                <tr 
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => onNavigate('edit_employee')}
                >
                  <td className="px-6 py-5">
                    <div className="w-[18px] h-[18px] border-2 border-gray-300 rounded-sm"></div>
                  </td>
                  <td className="px-6 py-5 text-[15px] text-gray-800 font-medium">Owner</td>
                  <td className="px-6 py-5 text-[15px] text-gray-800">nktheboss2004@g...</td>
                  <td className="px-6 py-5 text-[15px] text-gray-800">—</td>
                  <td className="px-6 py-5 text-[15px] text-gray-800">Owner</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 flex items-center border-t border-gray-100">
            <div className="flex items-center space-x-2 mr-10">
              <button className="p-2 text-gray-400 hover:bg-gray-100 rounded transition-colors border border-gray-100">
                <ChevronLeft size={20} />
              </button>
              <button className="p-2 text-gray-400 hover:bg-gray-100 rounded transition-colors border border-gray-100">
                <ChevronRight size={20} />
              </button>
            </div>
            
            <div className="flex items-center text-[14px] text-gray-600 mr-10 font-normal">
              <span>Page:</span>
              <div className="mx-2 px-3 py-1 bg-gray-50 border border-gray-200 rounded text-gray-800">
                1
              </div>
              <span className="ml-1 tracking-tight">of 1</span>
            </div>

            <div className="ml-auto flex items-center text-[14px] text-gray-600 space-x-3 relative" ref={dropdownRef}>
              <span className="font-normal">Rows per page:</span>
              <div 
                className="flex items-center space-x-1 border-b border-gray-300 pb-0.5 cursor-pointer hover:border-gray-500 transition-colors"
                onClick={() => setShowRowsPerPageDropdown(!showRowsPerPageDropdown)}
              >
                <span className="text-gray-800 font-normal w-5 text-center">{rowsPerPage}</span>
                <ChevronDown size={14} className="text-gray-400" />
              </div>

              {/* Rows Per Page Dropdown */}
              {showRowsPerPageDropdown && (
                <div className="absolute right-0 bottom-full mb-1 w-20 bg-white border border-gray-200 rounded shadow-lg py-1 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
                  {rowOptions.map((option) => (
                    <div 
                      key={option}
                      className={`px-4 py-2 text-[14px] cursor-pointer transition-colors ${rowsPerPage === option ? 'bg-[#1976d2] text-white' : 'text-gray-800 hover:bg-gray-100'}`}
                      onClick={() => {
                        setRowsPerPage(option);
                        setShowRowsPerPageDropdown(false);
                      }}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <PinCodeModal 
        isOpen={isSetPinModalOpen}
        onClose={() => setIsSetPinModalOpen(false)}
        title="SET PIN"
        description="When adding employees, the PIN authentication mode is activated. Set your own PIN to access the Loyverse POS app."
        onConfirm={(pin) => {
          console.log('New PIN set:', pin);
          setIsSetPinModalOpen(false);
          // Navigate to add employee page or handle logic here
        }}
      />
    </div>
  );
};

export default EmployeeListView;
