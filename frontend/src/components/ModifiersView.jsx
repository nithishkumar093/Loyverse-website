import React from 'react';
import { FileCheck, Plus } from 'lucide-react';

const ModifiersView = ({ onNavigate }) => {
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
                  <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                    <rect x="12" y="4" width="32" height="42" rx="2" stroke="#bdbdbd" strokeWidth="2" fill="none"/>
                    <path d="M32 4L44 16" stroke="#bdbdbd" strokeWidth="2"/>
                    <path d="M32 4V16H44" stroke="#bdbdbd" strokeWidth="2" fill="none"/>
                    <line x1="18" y1="24" x2="36" y2="24" stroke="#bdbdbd" strokeWidth="1.5"/>
                    <line x1="18" y1="30" x2="36" y2="30" stroke="#bdbdbd" strokeWidth="1.5"/>
                    <line x1="18" y1="36" x2="30" y2="36" stroke="#bdbdbd" strokeWidth="1.5"/>
                    <circle cx="38" cy="40" r="10" fill="white" stroke="#bdbdbd" strokeWidth="2"/>
                    <path d="M34 40L37 43L43 37" stroke="#bdbdbd" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-normal text-gray-600 mb-3">Item modifiers</h2>
              
              {/* Description */}
              <p className="text-[15px] text-gray-500 mb-8">
                Create sets of options that can be applied to items.{' '}
                <a href="#" className="text-[#8bc34a] hover:text-[#7cb342] hover:underline transition-colors">
                  Learn more
                </a>
              </p>

              {/* Add Modifier Button */}
              <button 
                onClick={() => onNavigate('modifier_create')}
                className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-8 py-2.5 rounded shadow-sm flex items-center gap-2 font-bold text-[14px] uppercase tracking-wider transition-all active:scale-95"
              >
                <Plus size={18} strokeWidth={3} />
                Add Modifier
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModifiersView;
