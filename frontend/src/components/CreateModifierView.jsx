import React, { useState } from 'react';
import { Plus, Trash2, GripVertical, PlusCircle } from 'lucide-react';

const CreateModifierView = ({ onNavigate }) => {
  const [modifierName, setModifierName] = useState('');
  const [options, setOptions] = useState([
    { id: 1, name: '', price: '0.00' }
  ]);

  const addOption = () => {
    setOptions([...options, { id: Date.now(), name: '', price: '0.00' }]);
  };

  const removeOption = (id) => {
    if (options.length > 1) {
      setOptions(options.filter(opt => opt.id !== id));
    }
  };

  const updateOption = (id, field, value) => {
    setOptions(options.map(opt => opt.id === id ? { ...opt, [field]: value } : opt));
  };

  const handleSave = () => {
    console.log('Saving modifier:', { name: modifierName, options });
    onNavigate('modifiers');
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <div className="flex-1 overflow-y-auto p-4 lg:p-12">
        <div className="w-full max-w-3xl mx-auto">
          <div className="bg-white rounded shadow-md overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Icon Header */}
            <div className="flex justify-center pt-10 pb-4">
              <div className="w-20 h-20 bg-[#8bc34a]/20 rounded-full flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 56 56" fill="none">
                  <rect x="12" y="4" width="32" height="42" rx="2" stroke="#8bc34a" strokeWidth="2.5" fill="none"/>
                  <path d="M32 4L44 16" stroke="#8bc34a" strokeWidth="2.5"/>
                  <path d="M32 4V16H44" stroke="#8bc34a" strokeWidth="2.5" fill="none"/>
                  <circle cx="38" cy="40" r="10" fill="white" stroke="#8bc34a" strokeWidth="2.5"/>
                  <path d="M34 40L37 43L43 37" stroke="#8bc34a" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            {/* Modifier Name Input */}
            <div className="px-8 pt-6 pb-8">
              <input
                type="text"
                placeholder="Modifier name"
                value={modifierName}
                onChange={(e) => setModifierName(e.target.value)}
                className="w-full text-2xl font-light text-gray-800 border-b border-gray-200 outline-none focus:border-[#8bc34a] pb-2 transition-colors placeholder-gray-300"
                autoFocus
              />
            </div>

            {/* Options Section */}
            <div className="px-8 pb-4">
              {options.map((option) => (
                <div key={option.id} className="flex items-center gap-4 py-4 border-b border-gray-50 group">
                  {/* Drag Handle */}
                  <GripVertical size={20} className="text-gray-300 cursor-grab flex-shrink-0" />

                  {/* Option Name */}
                  <input
                    type="text"
                    placeholder="Option name"
                    value={option.name}
                    onChange={(e) => updateOption(option.id, 'name', e.target.value)}
                    className="flex-1 text-[15px] text-gray-800 border-b border-gray-200 outline-none focus:border-[#8bc34a] pb-1 transition-colors placeholder-gray-300"
                  />

                  {/* Price */}
                  <div className="flex flex-col items-start">
                    <span className="text-[11px] text-gray-400 mb-0.5">Price</span>
                    <div className="flex items-center">
                      <span className="text-[15px] text-gray-600 mr-0.5">₹</span>
                      <input
                        type="text"
                        value={option.price}
                        onChange={(e) => updateOption(option.id, 'price', e.target.value)}
                        className="w-16 text-[15px] text-gray-800 border-b border-gray-200 outline-none focus:border-[#8bc34a] pb-1 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Delete Button */}
                  <button 
                    onClick={() => removeOption(option.id)}
                    className="text-gray-300 hover:text-gray-500 transition-colors flex-shrink-0 p-1"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}

              {/* Add Option */}
              <button 
                onClick={addOption}
                className="flex items-center gap-2 text-[#8bc34a] hover:text-[#7cb342] mt-6 mb-4 font-bold text-[13px] uppercase tracking-wider transition-colors"
              >
                <PlusCircle size={18} />
                Add Option
              </button>
            </div>

            {/* Footer Actions */}
            <div className="px-8 py-4 border-t border-gray-100 flex items-center justify-end gap-4 bg-white">
              <button 
                onClick={() => onNavigate('modifiers')}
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

export default CreateModifierView;
