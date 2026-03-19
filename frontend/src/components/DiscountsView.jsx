import React from 'react';
import { Tag, Plus } from 'lucide-react';

const DiscountsView = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-gray-100">
      <div className="flex-1 overflow-y-auto p-4 lg:p-12">
        <div className="w-full max-w-4xl mx-auto">
          <div className="bg-white rounded shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Empty State */}
            <div className="flex flex-col items-center justify-center py-20 px-8">
              {/* Icon */}
              <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-8">
                <div className="relative">
                  {/* Custom SVG Tag Icon replacing Lucide Tag for exact match */}
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <path d="M25.3333 13.3333L13.3333 13.3333L13.3333 25.3333L37.3333 49.3333C38.8955 50.8954 41.4281 50.8954 42.9902 49.3333L49.3333 42.9902C50.8954 41.4281 50.8954 38.8955 49.3333 37.3333L25.3333 13.3333Z" stroke="#bdbdbd" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="21" cy="21" r="2.5" fill="#bdbdbd"/>
                  </svg>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-normal text-gray-600 mb-3">Discounts</h2>
              
              {/* Description */}
              <p className="text-[15px] text-gray-500 mb-8">
                Create discounts that can be applied at the time of sale.{' '}
                <a href="#" className="text-[#8bc34a] hover:text-[#7cb342] hover:underline transition-colors">
                  Learn more
                </a>
              </p>

              {/* Add Discount Button */}
              <button 
                onClick={() => onNavigate('discount_create')}
                className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-8 py-2.5 rounded shadow-sm flex items-center gap-2 font-bold text-[14px] uppercase tracking-wider transition-all active:scale-95"
              >
                <Plus size={18} strokeWidth={3} />
                Add Discount
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscountsView;
