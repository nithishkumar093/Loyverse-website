import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  ArrowUpRight, 
  RotateCcw, 
  Search, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

const ReceiptsView = () => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [activeFilter, setActiveFilter] = useState('all');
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

  const receipts = [
    { no: '1-0003', date: '08 Mar 202612:38', employee: 'Owner', customer: '-', type: 'Sale', total: '₹20.00' },
    { no: '1-0002', date: '08 Mar 202612:36', employee: 'Owner', customer: '-', type: 'Sale', total: '₹20.00' },
    { no: '1-0001', date: '07 Mar 202616:24', employee: 'Owner', customer: '-', type: 'Sale', total: '₹60.00' },
  ];

  const filteredReceipts = receipts.filter(receipt => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'sales') return receipt.type === 'Sale';
    if (activeFilter === 'refunds') return receipt.type === 'Refund';
    return true;
  });

  const salesCount = receipts.filter(r => r.type === 'Sale').length;
  const refundsCount = receipts.filter(r => r.type === 'Refund').length;

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      {/* Summary Section */}
      <div className="bg-white rounded-sm border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {/* All Receipts */}
          <div 
            onClick={() => setActiveFilter('all')}
            className={`flex-1 p-6 flex items-center gap-6 relative group cursor-pointer hover:bg-gray-50/50 transition-colors ${activeFilter === 'all' ? 'bg-gray-50/30' : ''}`}
          >
            <div className="w-12 h-12 bg-slate-500 rounded-full flex items-center justify-center text-white shadow-sm">
              <FileText size={24} />
            </div>
            <div>
              <p className="text-[12px] font-medium text-gray-400 uppercase tracking-tight">All receipts</p>
              <p className="text-3xl font-normal text-gray-800 leading-none mt-1">{receipts.length}</p>
            </div>
            {/* Active Indicator Line */}
            {activeFilter === 'all' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#4caf50]"></div>
            )}
          </div>

          {/* Sales */}
          <div 
            onClick={() => setActiveFilter('sales')}
            className={`flex-1 p-6 flex items-center gap-6 relative group cursor-pointer hover:bg-gray-50/50 transition-colors ${activeFilter === 'sales' ? 'bg-gray-50/30' : ''}`}
          >
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white shadow-sm">
              <div className="relative">
                <FileText size={20} />
                <span className="absolute -bottom-1 -right-1 text-[10px] font-bold bg-green-500 ring-2 ring-green-500 rounded-full">$</span>
              </div>
            </div>
            <div>
              <p className="text-[12px] font-medium text-gray-400 uppercase tracking-tight">Sales</p>
              <p className="text-3xl font-normal text-gray-800 leading-none mt-1">{salesCount}</p>
            </div>
            {/* Active Indicator Line */}
            {activeFilter === 'sales' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#4caf50]"></div>
            )}
          </div>

          {/* Refunds */}
          <div 
            onClick={() => setActiveFilter('refunds')}
            className={`flex-1 p-6 flex items-center gap-6 relative group cursor-pointer hover:bg-gray-50/50 transition-colors ${activeFilter === 'refunds' ? 'bg-gray-50/30' : ''}`}
          >
            <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center text-white shadow-sm">
              <RotateCcw size={24} />
            </div>
            <div>
              <p className="text-[12px] font-medium text-gray-400 uppercase tracking-tight">Refunds</p>
              <p className="text-3xl font-normal text-gray-800 leading-none mt-1">{refundsCount}</p>
            </div>
            {/* Active Indicator Line */}
            {activeFilter === 'refunds' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#4caf50]"></div>
            )}
          </div>
        </div>
      </div>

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
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
            <Search size={20} />
          </button>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-4 px-6 text-[12px] font-medium text-gray-400 uppercase tracking-wider">Receipt no.</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-400 uppercase tracking-wider">Date</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-400 uppercase tracking-wider">Employee</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-400 uppercase tracking-wider">Customer</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-400 uppercase tracking-wider">Type</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-400 uppercase tracking-wider text-right pr-6">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredReceipts.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors cursor-pointer group">
                  <td className="py-5 px-6 text-[14px] text-gray-700">{row.no}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-700">{row.date}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-700">{row.employee}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-500 font-light">{row.customer}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-700">{row.type}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right font-medium pr-6">{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredReceipts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <FileText size={48} className="text-gray-300" strokeWidth={1.5} />
              </div>
              <h3 className="text-[18px] font-normal text-gray-900 mb-1">No data to display</h3>
              <p className="text-[14px] text-gray-500">There are no sales in the selected time period</p>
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

export default ReceiptsView;
