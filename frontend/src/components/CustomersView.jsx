import React from 'react';
import { 
  Users, 
  Plus, 
  Mail, 
  Phone, 
  MapPin, 
  Barcode, 
  MessageSquare,
  ChevronDown,
  User,
  FileText
} from 'lucide-react';

const CustomersView = ({ currentPage, onNavigate }) => {
  const renderEmptyState = () => (
    <div className="flex-1 bg-white border border-gray-100 shadow-sm rounded-sm flex flex-col items-center justify-center p-20 text-center">
      <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-8">
        <div className="relative">
          <Users size={64} className="text-gray-400" strokeWidth={1.5} />
        </div>
      </div>
      
      <h2 className="text-[24px] font-medium text-gray-800 mb-4">Customers</h2>
      
      <p className="text-[14px] text-gray-500 max-w-md mb-8 leading-relaxed">
        Here you can manage your customers. <span className="text-[#8bc34a] cursor-pointer hover:underline">Learn more</span>
      </p>

      <div className="flex items-center gap-6">
        <button 
          onClick={() => onNavigate('create_customer')}
          className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-6 py-2.5 rounded shadow-sm flex items-center gap-2 text-[13px] font-bold tracking-wide transition-colors uppercase"
        >
          <Plus size={18} strokeWidth={3} />
          ADD CUSTOMER
        </button>
        
        <button 
          onClick={() => onNavigate('import_customers')}
          className="text-[14px] font-bold text-gray-800 hover:opacity-70 transition-opacity tracking-wide uppercase"
        >
          IMPORT CUSTOMERS
        </button>
      </div>
    </div>
  );

  const renderCreateCustomer = () => (
    <div className="flex-1 flex flex-col gap-6">
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-8">
        <div className="flex flex-col items-center mb-10 text-center">
           {/* Profile Icon */}
           <div className="w-28 h-28 bg-[#7986cb] rounded-full flex items-center justify-center mb-10 shadow-inner">
              <User size={64} className="text-white opacity-90" strokeWidth={1.5} />
           </div>

           <div className="w-full max-w-2xl space-y-12 text-left">
              {/* Name */}
              <div className="relative group">
                <label className="text-[28px] text-gray-400 transition-all absolute top-2 left-0 pointer-events-none group-focus-within:text-[13px] group-focus-within:-top-4">Name</label>
                <input 
                  type="text" 
                  className="w-full border-b border-gray-200 py-2 text-[28px] text-gray-800 focus:border-[#4caf50] outline-none transition-all placeholder:opacity-0 focus:pt-6"
                  autoFocus
                />
              </div>

              {/* Email */}
              <div className="flex items-end gap-6 relative group">
                <Mail size={22} className="text-gray-400 mb-2.5" />
                <div className="flex-1 relative">
                  <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Email</label>
                  <input 
                    type="email" 
                    className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-end gap-6 relative group">
                <Phone size={22} className="text-gray-400 mb-2.5" />
                <div className="flex-1 relative">
                  <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Phone</label>
                  <input 
                    type="tel" 
                    className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-6 relative group">
                <MapPin size={22} className="text-gray-400 mt-2.5" />
                <div className="flex-1 space-y-8">
                  <div className="relative">
                    <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Address</label>
                    <input 
                      type="text" 
                      className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                    <div className="relative">
                      <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">City</label>
                      <input 
                        type="text" 
                        className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
                      />
                    </div>
                    <div className="relative">
                      <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">State</label>
                      <input 
                        type="text" 
                        className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
                      />
                    </div>
                    <div className="relative">
                      <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Postal code</label>
                      <input 
                        type="text" 
                        className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
                      />
                    </div>
                    <div className="relative">
                      <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Country</label>
                      <div className="border-b border-gray-200 py-2 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors h-[41px]">
                        <span className="text-[15px] text-gray-300"></span>
                        <ChevronDown size={18} className="text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer code */}
              <div className="flex items-end gap-6 relative group">
                <Barcode size={22} className="text-gray-400 mb-2.5" />
                <div className="flex-1 relative">
                  <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Customer code</label>
                  <input 
                    type="text" 
                    className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
                  />
                </div>
              </div>

              {/* Note */}
              <div className="flex items-start gap-6 relative group">
                <MessageSquare size={22} className="text-gray-400 mt-2.5" />
                <div className="flex-1 relative">
                  <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Note</label>
                  <textarea 
                    className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors min-h-[41px] resize-none"
                    rows="1"
                  />
                  <div className="text-[11px] text-gray-400 mt-1 text-right">0 / 255</div>
                </div>
              </div>
           </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-2">
        <button 
          onClick={() => onNavigate('customers')}
          className="bg-white border border-gray-200 text-gray-700 px-8 py-2.5 rounded shadow-sm text-[13px] font-bold tracking-wide hover:bg-gray-50 transition-colors uppercase shadow-sm"
        >
          CANCEL
        </button>
        <button 
          onClick={() => onNavigate('customers')}
          className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-10 py-2.5 rounded shadow-sm text-[13px] font-bold tracking-wide transition-colors uppercase shadow-[0_2px_5px_rgba(139,195,74,0.4)]"
        >
          SAVE
        </button>
      </div>
    </div>
  );

  const renderImportCustomers = () => (
    <div className="flex-1 flex flex-col items-center justify-center p-4">
      <div className="bg-white border border-gray-100 shadow-md rounded flex flex-col w-full max-w-[800px] overflow-hidden">
        <div className="p-8 border-b border-gray-50">
          <h2 className="text-[24px] font-medium text-gray-800 mb-2">Import customers</h2>
          <p className="text-[14px] text-gray-600">
            <span className="text-[#8bc34a] cursor-pointer hover:underline">Download the template file</span> and fill in with the customers information.
          </p>
        </div>

        <div className="p-8 pb-12">
          <div className="w-full h-[280px] bg-gray-50 border-2 border-dashed border-gray-100 rounded flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-gray-100/50 transition-colors">
            <div className="w-20 h-24 bg-gray-200/50 rounded flex items-center justify-center relative">
              <FileText size={48} className="text-gray-400" strokeWidth={1} />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-300 rounded-full opacity-50" />
            </div>
            <div className="text-center">
              <p className="text-[16px] text-gray-700 font-medium">Drag and drop your file here</p>
              <p className="text-[16px] text-[#8bc34a] font-medium">or select it on the computer</p>
            </div>
          </div>
        </div>

        <div className="p-4 px-8 border-t border-gray-100 flex items-center justify-between bg-white">
          <button className="text-[14px] font-bold text-gray-800 hover:opacity-70 transition-opacity tracking-wide uppercase">
            HELP
          </button>
          <div className="flex items-center gap-10 text-[14px] font-bold tracking-wide">
            <button 
              onClick={() => onNavigate('customers')}
              className="text-gray-800 hover:opacity-70 transition-opacity uppercase"
            >
              CANCEL
            </button>
            <button className="text-gray-300 cursor-not-allowed uppercase">
              UPLOAD
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col m-1 min-h-full">
      {(() => {
        switch(currentPage) {
          case 'create_customer': return renderCreateCustomer();
          case 'import_customers': return renderImportCustomers();
          default: return renderEmptyState();
        }
      })()}
    </div>
  );
};

export default CustomersView;
