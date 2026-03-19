import React, { useState } from 'react';
import { 
  FileText, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown,
  Columns
} from 'lucide-react';

const SalesByCategoryView = () => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  
  const mockData = [
    { 
      category: 'Tiffen', 
      itemsSold: 5, 
      netSales: '₹100.00', 
      costOfGoods: '₹125.00', 
      grossProfit: '-₹25.00' 
    }
  ];

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden flex flex-col">
        {/* Table Toolbar */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <button className="text-[13px] font-bold text-gray-700 hover:text-gray-900 transition-colors py-2 flex items-center gap-2 tracking-wide uppercase">
            EXPORT
          </button>
          
          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Columns size={20} />
          </button>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider w-[240px]">Category</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider text-right">Items sold</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider text-right">Net sales</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider text-right">Cost of goods</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider text-right pr-12">Gross profit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="py-5 px-6 text-[14px] text-gray-800">{row.category}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right font-medium">{row.itemsSold}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right">{row.netSales}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right">{row.costOfGoods}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right font-medium pr-12">{row.grossProfit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer / Pagination */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-[13px] text-gray-500 bg-white">
          <div className="flex items-center gap-1 border border-gray-200 rounded overflow-hidden">
            <button className="p-2 hover:bg-gray-50 disabled:opacity-30 border-r border-gray-200" disabled>
              <ChevronLeft size={18} />
            </button>
            <button className="p-2 hover:bg-gray-50 disabled:opacity-30" disabled>
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <span>Page:</span>
              <div className="w-10 h-8 border border-gray-200 rounded flex items-center justify-center text-gray-800 bg-gray-50/50">1</div>
              <span>of 1</span>
            </div>

            <div className="flex items-center gap-3">
              <span>Rows per page:</span>
              <div className="relative group border-b border-gray-200 pb-0.5 cursor-pointer hover:border-gray-400 transition-colors flex items-center gap-8">
                <span className="text-gray-800">{rowsPerPage}</span>
                <ChevronDown size={14} className="text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesByCategoryView;
