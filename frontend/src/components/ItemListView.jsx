import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Plus, Download, Upload, ChevronDown } from 'lucide-react';

const ItemListView = ({ onNavigate }) => {
  const [items, setItems] = useState([
    { id: 1, name: 'Dhosai', category: 'Tiffen', price: '₹20.00', cost: '₹25.00', margin: '-25%', inStock: '-' }
  ]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isRowsDropdownOpen, setIsRowsDropdownOpen] = useState(false);
  const rowsDropdownRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (rowsDropdownRef.current && !rowsDropdownRef.current.contains(event.target)) {
        setIsRowsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col h-full bg-gray-50/30">
      <div className="p-6">
        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
          {/* Action Toolbar */}
          <div className="p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => onNavigate('item_create')}
                className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-4 py-2 rounded flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                <Plus size={18} />
                Add Item
              </button>
              
              <button 
              onClick={() => onNavigate('item_import')}
              className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded text-sm font-bold uppercase tracking-wider transition-colors border border-gray-100 shadow-sm"
            >
              Import
            </button>
              
              <button className="text-gray-600 hover:text-gray-900 text-sm font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors">
                Export
              </button>
            </div>

            <div className="flex items-center gap-8">
              <div className="flex flex-col">
                <label className="text-[11px] text-gray-400 uppercase font-bold mb-0.5">Category</label>
                <div className="flex items-center text-[15px] text-gray-800 border-b border-gray-200 pb-1 cursor-pointer min-w-[120px] justify-between group">
                  <span>All items</span>
                  <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600" />
                </div>
              </div>

              <div className="flex flex-col">
                <label className="text-[11px] text-gray-400 uppercase font-bold mb-0.5">Stock alert</label>
                <div className="flex items-center text-[15px] text-gray-800 border-b border-gray-200 pb-1 cursor-pointer min-w-[120px] justify-between group">
                  <span>All items</span>
                  <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600" />
                </div>
              </div>

              <div className="text-gray-400 cursor-pointer hover:text-gray-600 transition-colors pt-4">
                <Search size={22} />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 h-14">
                  <th className="px-6 py-3 w-12">
                    <div className="w-4 h-4 rounded-sm border border-gray-300"></div>
                  </th>
                  <th className="px-6 py-3 text-[13px] font-bold text-gray-700 uppercase tracking-wider cursor-pointer group">
                    <div className="flex items-center gap-1">
                      Item name
                      <span className="text-gray-600">↑</span>
                    </div>
                  </th>
                  <th className="px-6 py-3 text-[13px] font-bold text-gray-700 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-[13px] font-bold text-gray-700 uppercase tracking-wider text-right">Price</th>
                  <th className="px-6 py-3 text-[13px] font-bold text-gray-700 uppercase tracking-wider text-right">Cost</th>
                  <th className="px-6 py-3 text-[13px] font-bold text-gray-700 uppercase tracking-wider text-right">Margin</th>
                  <th className="px-6 py-3 text-[13px] font-bold text-gray-700 uppercase tracking-wider text-right">In stock</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors h-14">
                    <td className="px-6 py-4">
                      <div className="w-4 h-4 rounded-sm border border-gray-300"></div>
                    </td>
                    <td className="px-6 py-4 text-[15px] text-gray-800">{item.name}</td>
                    <td className="px-6 py-4 text-[15px] text-gray-800">
                      <div className="flex items-center gap-2 cursor-pointer group">
                        {item.category}
                        <ChevronDown size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[15px] text-gray-800 text-right">{item.price}</td>
                    <td className="px-6 py-4 text-[15px] text-gray-800 text-right">{item.cost}</td>
                    <td className="px-6 py-4 text-[15px] text-gray-800 text-right">{item.margin}</td>
                    <td className="px-6 py-4 text-[15px] text-gray-800 text-right">{item.inStock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 flex items-center justify-between bg-white border-t border-gray-100">
            <div className="flex items-center bg-white border border-gray-200 rounded divide-x divide-gray-200 shadow-sm">
              <button className="p-2 text-gray-400 hover:text-[#4caf50] transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button className="p-2 text-gray-400 hover:text-[#4caf50] transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
            
            <div className="flex items-center gap-12 text-[#616161] text-[14px]">
              <div className="flex items-center gap-3">
                <span>Page:</span>
                <input 
                  type="text" 
                  value="1" 
                  className="w-10 h-8 border border-gray-200 rounded text-center outline-none focus:border-[#4caf50] shadow-sm"
                  readOnly 
                />
                <span>of 1</span>
              </div>
              
              <div className="flex items-center gap-4 relative" ref={rowsDropdownRef}>
                <span>Rows per page:</span>
                <div 
                  onClick={() => setIsRowsDropdownOpen(!isRowsDropdownOpen)}
                  className="flex items-center gap-2 border-b border-gray-200 pb-0.5 cursor-pointer min-w-[40px] justify-between group hover:border-[#4caf50] transition-colors"
                >
                  <span className="font-medium text-gray-900">{rowsPerPage}</span>
                  <ChevronDown size={14} className={`text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${isRowsDropdownOpen ? 'rotate-180' : ''}`} />
                </div>

                {isRowsDropdownOpen && (
                  <div className="absolute bottom-full left-0 w-full min-w-[60px] bg-white shadow-xl border border-gray-100 mb-1 py-1 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200 rounded">
                    {[10, 25, 50, 100].map((size) => (
                      <div 
                        key={size}
                        onClick={() => {
                          setRowsPerPage(size);
                          setIsRowsDropdownOpen(false);
                        }}
                        className={`px-3 py-2 text-[14px] cursor-pointer transition-colors ${rowsPerPage === size ? 'bg-[#4caf50] text-white font-bold' : 'text-gray-700 hover:bg-gray-50'}`}
                      >
                        {size}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemListView;
