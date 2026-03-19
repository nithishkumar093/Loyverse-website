import React from 'react';
import { LayoutGrid } from 'lucide-react';

const Toolbar = () => {
  return (
    <div className="flex justify-between items-center py-4 px-6 bg-white border-b border-gray-200">
      <button className="text-sm font-medium text-gray-700 hover:text-gray-900 uppercase tracking-wider">
        EXPORT
      </button>
      <button className="p-2 text-gray-500 hover:bg-gray-100 rounded">
        <LayoutGrid size={20} strokeWidth={1.5} />
      </button>
    </div>
  );
};

export default Toolbar;
