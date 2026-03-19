import React, { useState } from 'react';

const CategoryModal = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (name.trim()) {
      onSave(name);
      setName('');
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 backdrop-blur-[1px] animate-in fade-in duration-200">
      <div className="bg-white rounded shadow-2xl w-full max-w-[400px] overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-6 py-5">
          <h2 className="text-xl font-medium text-gray-800">Create category</h2>
        </div>

        {/* Modal Body */}
        <div className="px-8 pb-12">
          <div className="flex flex-col relative group">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              className="text-[15px] text-gray-800 border-b border-gray-200 outline-none focus:border-[#8bc34a] pb-1 transition-colors hover:border-gray-300 w-full placeholder-gray-300"
            />
          </div>
        </div>

        {/* Modal Actions */}
        <div className="px-6 py-4 bg-white flex items-center justify-end gap-2">
          <button 
            onClick={onClose}
            className="px-6 py-2 text-gray-800 hover:bg-gray-50 rounded text-sm font-bold uppercase tracking-wider transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={!name.trim()}
            className={`px-6 py-2 rounded text-sm font-bold uppercase tracking-wider transition-colors ${name.trim() ? 'text-[#8bc34a] hover:bg-green-50' : 'text-gray-300 cursor-not-allowed'}`}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;
