import React, { useState } from 'react';
import { Check } from 'lucide-react';

const CreateCategoryView = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#E0E0E0');

  const colors = [
    { value: '#E0E0E0', label: 'Gray' },
    { value: '#F44336', label: 'Red' },
    { value: '#E91E63', label: 'Pink' },
    { value: '#FF9800', label: 'Orange' },
    { value: '#CDDC39', label: 'Lime' },
    { value: '#4CAF50', label: 'Green' },
    { value: '#2196F3', label: 'Blue' },
    { value: '#9C27B0', label: 'Purple' },
  ];

  const handleSave = () => {
    console.log('Saving category:', { name, color: selectedColor });
    onNavigate('categories');
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <div className="flex-1 overflow-y-auto p-4 lg:p-12">
        <div className="w-full max-w-4xl mx-auto">
          <div className="bg-white rounded shadow-md overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Body */}
            <div className="px-8 pt-12 pb-16">
              <div className="relative group mb-12">
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-2xl font-light text-gray-800 border-b-2 border-gray-100 outline-none focus:border-[#8bc34a] pb-2 transition-colors placeholder-gray-300"
                  autoFocus
                />
              </div>

              {/* Color Picker Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className="aspect-square rounded-sm relative flex items-center justify-center transition-transform active:scale-95 group"
                    style={{ backgroundColor: color.value }}
                    title={color.label}
                  >
                    {selectedColor === color.value && (
                      <Check 
                        size={24} 
                        className={selectedColor === '#E0E0E0' ? 'text-gray-400' : 'text-white/80'} 
                        strokeWidth={3}
                      />
                    )}
                    <div className="absolute inset-0 ring-2 ring-black/0 group-hover:ring-black/5 rounded-sm transition-all" />
                  </button>
                ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-8 py-4 border-t border-gray-50 flex items-center justify-end gap-6 bg-white">
              <button 
                onClick={() => onNavigate('categories')}
                className="text-[14px] font-bold text-gray-800 uppercase tracking-wider hover:bg-gray-50 px-6 py-2 rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="text-[14px] font-bold text-[#8bc34a] uppercase tracking-wider hover:bg-green-50 px-6 py-2 rounded transition-colors"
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

export default CreateCategoryView;
