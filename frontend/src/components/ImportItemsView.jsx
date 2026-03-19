import React from 'react';
import { FileText } from 'lucide-react';

const ImportItemsView = ({ onNavigate }) => {
  const fileInputRef = React.useRef(null);

  const handleZoneClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <div className="flex-1 overflow-y-auto p-4 lg:p-12">
        <div className="bg-white rounded shadow-md w-full max-w-4xl mx-auto overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Card Header */}
          <div className="px-8 py-8">
            <h1 className="text-2xl font-light text-gray-800 mb-4">Import items</h1>
            <p className="text-[15px] text-gray-600">
              <span className="text-[#8bc34a] hover:underline cursor-pointer">Download the template file</span> and fill in with the items information.
            </p>
          </div>

          {/* Drag & Drop Zone */}
          <div className="px-8 pb-12">
            <div 
              onClick={handleZoneClick}
              className="border-2 border-dashed border-gray-100 bg-gray-50 rounded-sm p-16 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-gray-200 transition-colors"
            >
              <div className="mb-6 text-gray-300 group-hover:text-gray-400 transition-colors">
                <FileText size={80} strokeWidth={1.5} />
              </div>
              <div className="space-y-1">
                <p className="text-[18px] text-gray-500">Drag and drop your file here</p>
                <p className="text-[15px] text-[#8bc34a]">or select it on the computer</p>
              </div>
              <input 
                type="file" 
                ref={fileInputRef}
                className="hidden" 
                onChange={(e) => console.log('File selected:', e.target.files[0])}
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-8 py-4 border-t border-gray-50 flex items-center justify-between">
            <button className="text-[14px] font-bold text-gray-800 uppercase tracking-wider hover:bg-gray-50 px-4 py-2 rounded transition-colors">
              Help
            </button>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => onNavigate('item_list')}
                className="text-[14px] font-bold text-gray-800 uppercase tracking-wider hover:bg-gray-50 px-6 py-2 rounded transition-colors"
              >
                Cancel
              </button>
              <button 
                className="text-[14px] font-bold text-gray-300/60 uppercase tracking-wider px-6 py-2 cursor-default transition-colors"
                disabled
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportItemsView;
