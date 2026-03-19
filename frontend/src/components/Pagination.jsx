import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = () => {
  return (
    <div className="flex items-center px-6 py-4 bg-white border-t border-gray-200 text-sm text-gray-600 space-x-8">
      <div className="flex border border-gray-200 rounded">
        <button className="p-2 border-r border-gray-200 hover:bg-gray-50 text-gray-400">
          <ChevronLeft size={18} />
        </button>
        <button className="p-2 hover:bg-gray-50 text-gray-600">
          <ChevronRight size={18} />
        </button>
      </div>
      
      <div className="flex items-center space-x-2">
        <span>Page:</span>
        <input 
          type="text" 
          value="1" 
          readOnly 
          className="w-10 h-8 border border-gray-200 text-center bg-gray-50 focus:outline-none"
        />
        <span>of 3</span>
      </div>

      <div className="flex items-center space-x-2 border-l border-gray-200 pl-8">
        <span>Rows per page:</span>
        <div className="relative">
          <select className="appearance-none bg-transparent pr-8 focus:outline-none cursor-pointer border-b border-gray-300 pb-0.5">
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
