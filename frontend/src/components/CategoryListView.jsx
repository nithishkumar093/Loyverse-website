import React, { useState, useRef, useEffect } from 'react';
import { Plus, ChevronLeft, ChevronRight, MoreVertical, ChevronDown } from 'lucide-react';

const CategoryListView = ({ onNavigate }) => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isRowsDropdownOpen, setIsRowsDropdownOpen] = useState(false);
  const rowsDropdownRef = useRef(null);

  const categories = [
    { id: 1, name: 'Tiffen', itemCount: 1 }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (rowsDropdownRef.current && !rowsDropdownRef.current.contains(event.target)) {
        setIsRowsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <div className="flex-1 overflow-y-auto p-4 lg:p-12">
        <div className="w-full max-w-6xl mx-auto space-y-6">
          <div className="bg-white rounded shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 transition-all">
            {/* Action Bar */}
            <div className="p-6 border-b border-gray-100">
              <button 
                onClick={() => onNavigate('category_create')}
                className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-6 py-2 rounded shadow-sm flex items-center gap-2 font-bold text-[14px] uppercase tracking-wider transition-all active:scale-95"
              >
                <Plus size={18} strokeWidth={3} />
                Add Category
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 italic text-gray-500 text-[14px]">
                    <th className="px-6 py-4 w-12">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#8bc34a] focus:ring-[#8bc34a]" />
                    </th>
                    <th className="px-4 py-4 font-normal">Name</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <tr key={category.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer group">
                      <td className="px-6 py-4">
                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#8bc34a] focus:ring-[#8bc34a]" onClick={(e) => e.stopPropagation()} />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
                          <div>
                            <p className="text-[15px] font-normal text-gray-800">{category.name}</p>
                            <p className="text-[13px] text-gray-500">{category.itemCount} item</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="p-4 flex items-center justify-between border-t border-gray-50 bg-white">
              <div className="flex items-center gap-2">
                <div className="flex items-center border border-gray-200 rounded overflow-hidden shadow-sm">
                  <button className="p-2 hover:bg-gray-50 text-gray-400 border-r border-gray-200 transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                  <button className="p-2 hover:bg-gray-50 text-gray-400 transition-colors">
                    <ChevronRight size={20} />
                  </button>
                </div>
                <div className="ml-6 flex items-center gap-2 text-[14px] text-gray-600">
                  <span>Page:</span>
                  <div className="w-12 h-9 border border-gray-200 rounded flex items-center justify-center bg-gray-50/50">1</div>
                  <span className="ml-1 text-gray-400">of 1</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-[14px] text-gray-600">
                <div className="flex items-center gap-4 relative" ref={rowsDropdownRef}>
                  <span>Rows per page:</span>
                  <div 
                    onClick={() => setIsRowsDropdownOpen(!isRowsDropdownOpen)}
                    className="flex items-center gap-4 border-b border-gray-200 pb-0.5 cursor-pointer min-w-[40px] justify-between group hover:border-[#8bc34a] transition-colors"
                  >
                    <span className="font-medium text-gray-900">{rowsPerPage}</span>
                    <ChevronDown size={14} className={`text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${isRowsDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>

                  {isRowsDropdownOpen && (
                    <div className="absolute bottom-full left-0 w-full min-w-[60px] bg-white shadow-xl border border-gray-100 mb-2 py-1 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200 rounded">
                      {[10, 25, 50, 100].map((option) => (
                        <button
                          key={option}
                          onClick={() => {
                            setRowsPerPage(option);
                            setIsRowsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors ${rowsPerPage === option ? 'text-[#8bc34a] font-bold' : 'text-gray-700'}`}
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
      </div>
    </div>
  );
};

export default CategoryListView;
