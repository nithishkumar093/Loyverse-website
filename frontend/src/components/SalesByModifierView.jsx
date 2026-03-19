import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  LayoutGrid
} from 'lucide-react';

const SalesByModifierView = () => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isRowsPerPageOpen, setIsRowsPerPageOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsRowsPerPageOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const data = []; // Empty state for now as per screenshot

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      {/* Table Section */}
      <div className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden flex flex-col">
        {/* Table Toolbar */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-1 group cursor-pointer">
            <button className="text-[13px] font-bold text-gray-700 hover:text-gray-900 transition-colors uppercase tracking-wide">
              EXPORT
            </button>
            <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600" />
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-sm transition-colors text-gray-400 border border-gray-200">
            <LayoutGrid size={20} />
          </button>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-4 px-6 text-[12px] font-medium text-gray-400 uppercase tracking-wider w-1/3">Modifier</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-400 uppercase tracking-wider text-right">Quantity sold</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-400 uppercase tracking-wider text-right pr-6">Gross sales</th>
              </tr>
            </thead>
            <tbody>
              {/* Empty state handled below the table for better centering */}
            </tbody>
          </table>
          
          {data.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <FileText size={48} className="text-gray-300" strokeWidth={1.5} />
              </div>
              <h3 className="text-[18px] font-normal text-gray-900 mb-1">No data to display</h3>
              <p className="text-[14px] text-gray-500 max-w-xs mx-auto">
                There are no sales with modifiers applied in the selected time period
              </p>
            </div>
          )}
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-white text-[13px] text-gray-500">
          <div className="flex items-center gap-1 border border-gray-200 rounded overflow-hidden shadow-sm">
            <button className="p-2 hover:bg-gray-50 disabled:opacity-30 border-r border-gray-200" disabled>
              <ChevronLeft size={20} />
            </button>
            <button className="p-2 hover:bg-gray-50 disabled:opacity-30" disabled>
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <span>Page:</span>
              <div className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded text-gray-800 bg-gray-50">1</div>
              <span>of 1</span>
            </div>

            <div className="flex items-center gap-3 relative" ref={dropdownRef}>
              <span>Rows per page:</span>
              <div 
                onClick={() => setIsRowsPerPageOpen(!isRowsPerPageOpen)}
                className="relative group border-b border-gray-200 pb-0.5 cursor-pointer hover:border-gray-400 transition-colors flex items-center gap-6"
              >
                <span className="text-gray-800">{rowsPerPage}</span>
                <ChevronDown size={14} className="text-gray-400" />
              </div>

              {/* Rows per page dropdown */}
              {isRowsPerPageOpen && (
                <div className="absolute bottom-full left-[85px] mb-2 w-28 bg-white rounded shadow-[0_2px_10px_rgba(0,0,0,0.15)] border border-gray-100 py-1 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
                  {[10, 25, 50, 100].map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setRowsPerPage(option);
                        setIsRowsPerPageOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-[14px] transition-colors ${
                        rowsPerPage === option 
                          ? 'bg-gray-100 text-[#4caf50] font-medium' 
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesByModifierView;
