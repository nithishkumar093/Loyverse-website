import React, { useState } from 'react';
import { Plus, Trash2, GripVertical } from 'lucide-react';

const VariantsModal = ({ isOpen, onClose, onSave }) => {
  const [options, setOptions] = useState([
    { id: Date.now(), name: '', values: '' }
  ]);

  if (!isOpen) return null;

  const addOption = () => {
    setOptions([...options, { id: Date.now(), name: '', values: '' }]);
  };

  const removeOption = (id) => {
    if (options.length > 1) {
      setOptions(options.filter(opt => opt.id !== id));
    }
  };

  const updateOption = (id, field, value) => {
    setOptions(options.map(opt => opt.id === id ? { ...opt, [field]: value } : opt));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-[1px] animate-in fade-in duration-200">
      <div className="bg-white rounded shadow-2xl w-full max-w-[640px] overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-medium text-gray-800">Create options</h2>
        </div>

        {/* Modal Body */}
        <div className="p-8 space-y-8 min-h-[200px] max-h-[60vh] overflow-y-auto">
          {options.map((option) => (
            <div key={option.id} className="flex items-start gap-4 animate-in slide-in-from-top-2 duration-200">
              <div className="pt-2 cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-400">
                <GripVertical size={24} />
              </div>
              
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col">
                  <input
                    type="text"
                    placeholder="Option name"
                    value={option.name}
                    onChange={(e) => updateOption(option.id, 'name', e.target.value)}
                    className="text-[15px] text-gray-800 border-b border-gray-200 outline-none focus:border-[#4caf50] pb-1 transition-colors hover:border-gray-300"
                  />
                </div>
                
                <div className="flex flex-col relative">
                  <input
                    type="text"
                    placeholder="Option values"
                    value={option.values}
                    onChange={(e) => updateOption(option.id, 'values', e.target.value)}
                    className="text-[15px] text-gray-800 border-b border-gray-200 outline-none focus:border-[#4caf50] pb-1 transition-colors hover:border-gray-300"
                  />
                  <p className="text-[11px] text-gray-400 mt-2">Press Enter to add the value</p>
                </div>
              </div>

              <button 
                onClick={() => removeOption(option.id)}
                className={`pt-2 transition-colors ${options.length > 1 ? 'text-gray-400 hover:text-red-500' : 'text-gray-100 cursor-default'}`}
                disabled={options.length <= 1}
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}

          <div className="pt-2">
            <button 
              onClick={addOption}
              className="flex items-center gap-2 text-[#4caf50] bg-[#f1f8e9] hover:bg-[#e8f5e9] px-4 py-2 rounded transition-colors font-bold uppercase tracking-wider text-[13px]"
            >
              <Plus size={18} className="stroke-[3px]" />
              Add Option
            </button>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="px-6 py-4 bg-white border-t border-gray-50 flex items-center justify-end gap-2">
          <button 
            onClick={onClose}
            className="px-6 py-2 text-gray-600 hover:bg-gray-50 rounded text-sm font-bold uppercase tracking-wider transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => onSave(options)}
            className="px-6 py-2 text-gray-400 hover:bg-gray-50 rounded text-sm font-bold uppercase tracking-wider transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default VariantsModal;
