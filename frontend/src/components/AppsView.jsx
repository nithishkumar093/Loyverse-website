import React from 'react';
import { Puzzle } from 'lucide-react';

const AppsView = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-[400px]">
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-12 flex flex-col items-center text-center max-w-2xl w-full">
        {/* Icon Circle */}
        <div className="w-40 h-40 bg-gray-50 rounded-full flex items-center justify-center mb-8">
          <Puzzle size={80} className="text-gray-300" strokeWidth={1} />
        </div>

        {/* Title */}
        <h2 className="text-[28px] font-medium text-gray-700 mb-4">Apps</h2>

        {/* Description */}
        <p className="text-[16px] text-gray-500 mb-10 leading-relaxed max-w-md">
          Connect accounting, ecommerce, marketing and other apps to your Loyverse account
        </p>

        {/* Button */}
        <button className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-8 py-3 rounded shadow-sm text-[14px] font-bold tracking-wide transition-all uppercase">
          GO TO APP MARKETPLACE
        </button>
      </div>
    </div>
  );
};

export default AppsView;
