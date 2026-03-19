import React, { useState } from 'react';
import { Info, Plus, ChevronDown } from 'lucide-react';
import VariantsModal from './VariantsModal';
import CategoryModal from './CategoryModal';

const CreateItemView = ({ onNavigate }) => {
  const [soldBy, setSoldBy] = useState('each');
  const [isAvailable, setIsAvailable] = useState(true);
  const [representation, setRepresentation] = useState('color');
  const [selectedColor, setSelectedColor] = useState('gray');
  const [selectedShape, setSelectedShape] = useState('square');
  const [isVariantsModalOpen, setIsVariantsModalOpen] = useState(false);
  const [isComposite, setIsComposite] = useState(false);
  const [trackStock, setTrackStock] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('No category');
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [itemImage, setItemImage] = useState(null);

  const categoryRef = React.useRef(null);
  const imageInputRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setIsCategoryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const categories = ['No category', 'Tiffen'];
  const colors = [
    { id: 'gray', value: '#e0e0e0' },
    { id: 'red', value: '#f44336' },
    { id: 'pink', value: '#e91e63' },
    { id: 'orange', value: '#ff9800' },
    { id: 'yellow_green', value: '#cddc39' },
    { id: 'green', value: '#4caf50' },
    { id: 'blue', value: '#2196f3' },
    { id: 'purple', value: '#9c27b0' }
  ];

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
        {/* Main Item Info Section */}
        <div className="bg-white rounded shadow-sm border border-gray-100 p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-8">
            <div className="flex flex-col">
              <input 
                type="text" 
                placeholder="Name" 
                className="text-2xl font-light text-gray-800 border-b border-gray-200 outline-none focus:border-[#4caf50] pb-2 transition-colors placeholder-gray-300"
              />
            </div>
            <div className="flex flex-col justify-end relative" ref={categoryRef}>
              <label className="text-[11px] text-gray-400 uppercase font-bold mb-0.5">Category</label>
              <div 
                onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                className="flex items-center text-[15px] text-gray-800 border-b border-gray-200 pb-1 cursor-pointer justify-between group"
              >
                <span>{selectedCategory}</span>
                <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600" />
              </div>

              {isCategoryDropdownOpen && (
                <div className="absolute top-full left-0 w-full bg-white shadow-lg border border-gray-100 mt-1 py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                  {categories.map((cat) => (
                    <div 
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setIsCategoryDropdownOpen(false);
                      }}
                      className={`px-4 py-2.5 text-[15px] cursor-pointer transition-colors ${selectedCategory === cat ? 'bg-gray-50 text-gray-900 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      {cat}
                    </div>
                  ))}
                  <div className="border-t border-gray-100 my-1"></div>
                  <div 
                    onClick={() => {
                      setIsCategoryModalOpen(true);
                      setIsCategoryDropdownOpen(false);
                    }}
                    className="px-4 py-2.5 text-[15px] text-[#4caf50] hover:bg-green-50 cursor-pointer flex items-center gap-2 font-medium"
                  >
                    <Plus size={16} />
                    Add category
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mb-8">
            <textarea 
              placeholder="Description" 
              className="w-full h-24 p-3 border border-gray-200 rounded outline-none focus:border-[#4caf50] transition-colors text-gray-700 resize-none placeholder-gray-300"
            />
          </div>

          <div className="flex items-center mb-8 bg-white">
            <div 
              onClick={() => setIsAvailable(!isAvailable)}
              className={`w-5 h-5 rounded cursor-pointer flex items-center justify-center mr-3 border-2 transition-colors ${isAvailable ? 'bg-[#4caf50] border-[#4caf50]' : 'border-gray-300'}`}
            >
              {isAvailable && (
                <svg width="12" height="10" viewBox="0 0 12 10" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M1 5L4.5 8.5L11 1" />
                </svg>
              )}
            </div>
            <span className="text-[15px] text-gray-700">The item is available for sale</span>
          </div>

          <div className="flex items-center gap-8 mb-12">
            <span className="text-[14px] text-gray-500 font-medium">Sold by</span>
            <div className="flex items-center gap-6">
              <div 
                onClick={() => setSoldBy('each')}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${soldBy === 'each' ? 'border-[#4caf50]' : 'border-gray-300'}`}>
                  {soldBy === 'each' && <div className="w-2.5 h-2.5 rounded-full bg-[#4caf50]" />}
                </div>
                <span className="text-[15px] text-gray-700">Each</span>
              </div>
              <div 
                onClick={() => setSoldBy('weight')}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${soldBy === 'weight' ? 'border-[#4caf50]' : 'border-gray-300'}`}>
                  {soldBy === 'weight' && <div className="w-2.5 h-2.5 rounded-full bg-[#4caf50]" />}
                </div>
                <span className="text-[15px] text-gray-700">Weight/Volume</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="flex flex-col relative group">
              <label className="text-[11px] text-gray-400 font-bold mb-0.5">Price</label>
              <input type="text" placeholder="Price" className="text-[15px] text-gray-800 border-b border-gray-200 outline-none focus:border-[#4caf50] pb-1 transition-colors" />
              <p className="text-[11px] text-gray-400 mt-2">To indicate the price upon sale, leave the field blank</p>
            </div>
            <div className="flex flex-col relative">
              <label className="text-[11px] text-gray-400 font-bold mb-0.5">Cost</label>
              <div className="flex items-center border-b border-gray-200 pb-1 group focus-within:border-[#4caf50] transition-colors">
                <span className="text-[15px] text-gray-800 mr-1">₹</span>
                <input type="text" defaultValue="0.00" className="w-full text-[15px] text-gray-800 outline-none bg-transparent" />
              </div>
            </div>
            <div className="flex flex-col relative">
              <label className="text-[11px] text-gray-400 font-bold mb-0.5 uppercase tracking-wide">SKU</label>
              <input type="text" defaultValue="10000" className="text-[15px] text-gray-800 border-b border-gray-200 outline-none focus:border-[#4caf50] pb-1 transition-colors" />
              <p className="text-[11px] text-gray-400 mt-2">Unique identifier assigned to an item</p>
            </div>
            <div className="flex flex-col relative">
              <label className="text-[11px] text-gray-400 font-bold mb-0.5">Barcode</label>
              <input type="text" className="text-[15px] text-gray-800 border-b border-gray-200 outline-none focus:border-[#4caf50] pb-1 transition-colors" />
            </div>
          </div>
        </div>

        {/* Inventory Section */}
        <div className="bg-white rounded shadow-sm border border-gray-100 p-8 max-w-4xl mx-auto">
          <h2 className="text-[18px] text-gray-800 mb-8">Inventory</h2>
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[15px] text-gray-700">Composite item</span>
                <Info size={16} className="text-gray-400" />
              </div>
              <div 
                onClick={() => setIsComposite(!isComposite)}
                className={`w-10 h-5 rounded-full relative cursor-pointer transition-all duration-200 ${isComposite ? 'bg-[#8bc34a]' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-200 ${isComposite ? 'left-[22px]' : 'left-0.5'}`} />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[15px] text-gray-700">Track stock</span>
              <div 
                onClick={() => setTrackStock(!trackStock)}
                className={`w-10 h-5 rounded-full relative cursor-pointer transition-all duration-200 ${trackStock ? 'bg-[#8bc34a]' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-200 ${trackStock ? 'left-[22px]' : 'left-0.5'}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Variants Section */}
        <div className="bg-white rounded shadow-sm border border-gray-100 p-8 max-w-4xl mx-auto">
          <h2 className="text-[18px] text-gray-800 mb-2">Variants</h2>
          <p className="text-[14px] text-gray-500 mb-8 transition-colors">Use variants if an item has different sizes, colors or other options</p>
          <button 
            onClick={() => setIsVariantsModalOpen(true)}
            className="text-[#4caf50] hover:bg-green-50 px-4 py-2 rounded -ml-4 flex items-center gap-3 text-sm font-bold uppercase tracking-wider transition-colors"
          >
            <Plus size={20} />
            Add Variants
          </button>
        </div>

        {/* Representation Section */}
        <div className="bg-white rounded shadow-sm border border-gray-100 p-8 max-w-4xl mx-auto mb-12">
          <h2 className="text-[18px] text-gray-800 mb-8">Representation on POS</h2>
          <div className="flex items-center gap-12 mb-8">
            <div 
              onClick={() => setRepresentation('color')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${representation === 'color' ? 'border-[#4caf50]' : 'border-gray-300'}`}>
                {representation === 'color' && <div className="w-2.5 h-2.5 rounded-full bg-[#4caf50]" />}
              </div>
              <span className="text-[15px] text-gray-700">Color and shape</span>
            </div>
            <div 
              onClick={() => setRepresentation('image')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${representation === 'image' ? 'border-[#4caf50]' : 'border-gray-300'}`}>
                {representation === 'image' && <div className="w-2.5 h-2.5 rounded-full bg-[#4caf50]" />}
              </div>
              <span className="text-[15px] text-gray-700">Image</span>
            </div>
          </div>
          
          <div className="flex items-start gap-12">
            <div className="flex-1">
              {representation === 'color' ? (
                <div className="space-y-8">
                  {/* Color Swatches */}
                  <div className="flex flex-wrap gap-2">
                    {colors.map((color) => (
                      <div 
                        key={color.id}
                        onClick={() => setSelectedColor(color.id)}
                        className="w-12 h-12 rounded cursor-pointer transition-transform hover:scale-110 flex items-center justify-center relative shadow-sm"
                        style={{ backgroundColor: color.value }}
                      >
                        {selectedColor === color.id && (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="opacity-70">
                            <path d="M20 6L9 17L4 12" />
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Shape Selection */}
                  <div className="flex flex-wrap gap-2">
                    <div 
                      onClick={() => setSelectedShape('square')}
                      className={`w-14 h-12 border rounded flex items-center justify-center cursor-pointer transition-colors ${selectedShape === 'square' ? 'border-gray-400 bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      <div className="w-6 h-6 border-2 border-gray-400 rounded-sm" />
                    </div>
                    <div 
                      onClick={() => setSelectedShape('circle')}
                      className={`w-14 h-12 border rounded flex items-center justify-center cursor-pointer transition-colors ${selectedShape === 'circle' ? 'border-gray-400 bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      <div className="w-7 h-7 border-2 border-gray-400 rounded-full" />
                    </div>
                    <div 
                      onClick={() => setSelectedShape('cog')}
                      className={`w-14 h-12 border rounded flex items-center justify-center cursor-pointer transition-colors ${selectedShape === 'cog' ? 'border-gray-400 bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      <div className="w-7 h-7 border-2 border-dashed border-gray-400 rounded-full flex items-center justify-center">
                        <div className="w-4 h-4 border border-gray-400 rounded-full" />
                      </div>
                    </div>
                    <div 
                      onClick={() => setSelectedShape('diamond')}
                      className={`w-14 h-12 border rounded flex items-center justify-center cursor-pointer transition-colors ${selectedShape === 'diamond' ? 'border-gray-400 bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      <div className="w-6 h-6 border-2 border-gray-400 rotate-45 rounded-sm" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <input 
                    type="file" 
                    ref={imageInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setItemImage(URL.createObjectURL(e.target.files[0]));
                      }
                    }}
                  />
                  {!itemImage ? (
                    <button 
                      onClick={() => imageInputRef.current?.click()}
                      className="text-[#4caf50]/70 hover:text-[#4caf50] hover:bg-green-50/50 px-4 py-2 rounded -ml-4 flex items-center gap-3 text-sm font-bold uppercase tracking-wider transition-all duration-300"
                    >
                      <Plus size={20} />
                      Upload Image
                    </button>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="text-gray-500 text-[14px]">Image uploaded</div>
                      <button 
                        onClick={() => setItemImage(null)}
                        className="text-red-500 hover:bg-red-50 px-4 py-2 rounded text-sm font-bold uppercase tracking-wider transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="w-40 h-40 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center overflow-hidden relative group">
              {representation === 'color' ? (
                <div 
                  className={`w-full h-full flex items-center justify-center transition-all duration-300`}
                  style={{ backgroundColor: colors.find(c => c.id === selectedColor)?.value }}
                >
                  {selectedShape === 'square' && <div className="w-24 h-24 border-4 border-white/30 rounded-lg" />}
                  {selectedShape === 'circle' && <div className="w-24 h-24 border-4 border-white/30 rounded-full" />}
                  {selectedShape === 'cog' && <div className="w-24 h-24 border-4 border-dashed border-white/30 rounded-full" />}
                  {selectedShape === 'diamond' && <div className="w-20 h-20 border-4 border-white/30 rotate-45 rounded-lg" />}
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-50">
                  {itemImage ? (
                    <img src={itemImage} alt="Item preview" className="w-full h-full object-cover" />
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-20 h-20 text-gray-200">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-1.96-2.36L6.5 17h11l-3.54-4.71z" />
                    </svg>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Actions */}
      <div className="bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-4 shadow-lg relative z-20">
        <button 
          onClick={() => onNavigate('item_list')}
          className="px-6 py-2.5 text-gray-600 hover:bg-gray-50 rounded text-sm font-bold uppercase tracking-wider transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={() => onNavigate('item_list')}
          className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-8 py-2.5 rounded text-sm font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95"
        >
          Save
        </button>
      </div>

      <VariantsModal 
        isOpen={isVariantsModalOpen} 
        onClose={() => setIsVariantsModalOpen(false)}
        onSave={(options) => {
          console.log('Saved options:', options);
          setIsVariantsModalOpen(false);
        }}
      />

      <CategoryModal 
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        onSave={(newCategory) => {
          console.log('New category:', newCategory);
          setSelectedCategory(newCategory);
          setIsCategoryModalOpen(false);
        }}
      />
    </div>
  );
};

export default CreateItemView;
