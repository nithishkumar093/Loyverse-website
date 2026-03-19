import React, { useState } from 'react';

const CreateDiscountView = ({ onNavigate }) => {
  const [discountName, setDiscountName] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState('');
  const [restrictedAccess, setRestrictedAccess] = useState(false);

  const handleSave = () => {
    console.log('Saving discount:', { name: discountName, type: discountType, value: discountValue, restrictedAccess });
    onNavigate('discounts_items');
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <div className="flex-1 overflow-y-auto p-4 lg:p-12">
        <div className="w-full max-w-3xl mx-auto">
          <div className="bg-white rounded shadow-md overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Icon Header */}
            <div className="flex justify-center pt-10 pb-4">
              <div className="w-24 h-24 bg-[#e91e63] rounded-full flex items-center justify-center">
                {/* Custom SVG Tag Icon - White to contrast with pink background */}
                <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
                  <path d="M25.3333 13.3333L13.3333 13.3333L13.3333 25.3333L37.3333 49.3333C38.8955 50.8954 41.4281 50.8954 42.9902 49.3333L49.3333 42.9902C50.8954 41.4281 50.8954 38.8955 49.3333 37.3333L25.3333 13.3333Z" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="21" cy="21" r="3" fill="white"/>
                </svg>
              </div>
            </div>

            {/* Form Fields container */}
            <div className="px-8 md:px-12 pt-6 pb-2">
              
              {/* Name Input */}
              <div className="mb-10">
                <input
                  type="text"
                  placeholder="Name"
                  value={discountName}
                  onChange={(e) => setDiscountName(e.target.value)}
                  className="w-full text-2xl font-normal text-gray-800 border-b border-gray-200 outline-none focus:border-[#8bc34a] pb-2 transition-colors placeholder-gray-400"
                  autoFocus
                />
              </div>

              {/* Type Radio Group */}
              <div className="flex items-center gap-12 mb-10">
                <span className="text-[15px] text-gray-800 w-16">Type</span>
                <div className="flex gap-10">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative w-5 h-5 flex items-center justify-center">
                      <input 
                        type="radio" 
                        name="discountType" 
                        value="percentage"
                        checked={discountType === 'percentage'}
                        onChange={() => setDiscountType('percentage')}
                        className="peer sr-only" 
                      />
                      <div className="w-5 h-5 border-2 border-gray-400 rounded-full group-hover:border-[#8bc34a] peer-checked:border-[#8bc34a] transition-colors"></div>
                      {/* Inner dot for checked state */}
                      <div className={`absolute w-2.5 h-2.5 bg-[#8bc34a] rounded-full transition-transform ${discountType === 'percentage' ? 'scale-100' : 'scale-0'}`}></div>
                    </div>
                    <span className="text-[15px] text-gray-800">Percentage</span>
                  </label>
                  
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative w-5 h-5 flex items-center justify-center">
                      <input 
                        type="radio" 
                        name="discountType" 
                        value="amount"
                        checked={discountType === 'amount'}
                        onChange={() => setDiscountType('amount')}
                        className="peer sr-only" 
                      />
                      <div className="w-5 h-5 border-2 border-gray-400 rounded-full group-hover:border-[#8bc34a] peer-checked:border-[#8bc34a] transition-colors"></div>
                      <div className={`absolute w-2.5 h-2.5 bg-[#8bc34a] rounded-full transition-transform ${discountType === 'amount' ? 'scale-100' : 'scale-0'}`}></div>
                    </div>
                    <span className="text-[15px] text-gray-800">Amount</span>
                  </label>
                </div>
              </div>

              {/* Value Input */}
              <div className="mb-10">
                <input
                  type="text"
                  placeholder="Value"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  className="w-full text-[15px] text-gray-800 border-b border-gray-200 outline-none focus:border-[#8bc34a] pb-2 transition-colors placeholder-gray-400"
                />
                <p className="text-[13px] text-gray-500 mt-2">To indicate the value upon sale, leave the field blank</p>
              </div>

              {/* Restricted access Toggle */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="text-[15px] text-gray-800 font-normal">Restricted access</h3>
                  <p className="text-[14px] text-gray-500 mt-1 max-w-[80%]">
                    Only employees with appropriate access right are able to apply this discount
                  </p>
                </div>
                
                {/* Toggle Switch */}
                <button 
                  onClick={() => setRestrictedAccess(!restrictedAccess)}
                  className="relative flex-shrink-0 cursor-pointer pt-1"
                >
                  <div className={`w-9 h-3.5 rounded-full transition-colors duration-200 ease-in-out ${restrictedAccess ? 'bg-[#8bc34a]/50' : 'bg-gray-300'}`}></div>
                  <div className={`absolute left-0 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${restrictedAccess ? 'translate-x-4 border border-[#8bc34a]' : 'translate-x-0 border border-gray-200'}`}>
                    {restrictedAccess && <div className="absolute inset-0 bg-[#8bc34a] rounded-full opacity-20"></div>}
                  </div>
                </button>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-8 py-4 border-t border-gray-100 flex items-center justify-end gap-4 bg-white mt-4">
              <button 
                onClick={() => onNavigate('discounts_items')}
                className="px-8 py-2.5 text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded text-[13px] font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-8 py-2.5 bg-[#8bc34a] hover:bg-[#7cb342] text-white rounded text-[13px] font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateDiscountView;
