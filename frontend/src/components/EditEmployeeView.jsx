import React, { useState } from 'react';
import { User, Mail, Phone, Users, X } from 'lucide-react';
import PinCodeModal from './PinCodeModal';

const EditEmployeeView = ({ onNavigate }) => {
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-full bg-white font-sans relative">
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#f5f5f5] p-4 lg:p-8 flex justify-center relative">
        <div className="w-full max-w-[800px] h-fit relative z-10">
          <div className="bg-white rounded shadow-[0_2px_5px_rgba(0,0,0,0.1),0_2px_5px_rgba(0,0,0,0.2)] p-6 lg:p-10 mb-6">
            
            {/* Avatar Section */}
            <div className="flex justify-center mb-8">
              <div className="w-32 h-32 bg-[#009688] rounded-full flex items-center justify-center shadow-inner">
                <User size={80} className="text-white opacity-90" />
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-8 max-w-[600px] mx-auto">
              
              {/* Name Field */}
              <div className="relative pt-4">
                <label className="absolute top-0 left-0 text-[12px] text-gray-500 font-medium">Name</label>
                <div className="border-b border-gray-300 pb-2">
                  <input 
                    type="text" 
                    defaultValue="Owner" 
                    className="w-full text-[24px] text-gray-800 outline-none bg-transparent"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="flex items-end space-x-4">
                <div className="text-gray-500 pb-2">
                  <Mail size={24} />
                </div>
                <div className="flex-1 relative">
                  <label className="absolute -top-4 left-0 text-[12px] text-gray-500 font-medium">Email</label>
                  <div className="border-b border-gray-200 border-dotted pb-2">
                    <input 
                      type="email" 
                      defaultValue="nktheboss2004@gmail.com" 
                      className="w-full text-[16px] text-gray-800 outline-none bg-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Phone Field */}
              <div className="flex items-end space-x-4">
                <div className="text-gray-500 pb-2">
                  <Phone size={24} />
                </div>
                <div className="flex-1 relative">
                  <label className="absolute -top-4 left-0 text-[12px] text-gray-500 font-medium">Phone</label>
                  <div className="border-b border-gray-300 pb-2">
                    <input 
                      type="text" 
                      placeholder="" 
                      className="w-full text-[16px] text-gray-800 outline-none bg-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Role Field */}
              <div className="flex items-end space-x-4">
                <div className="text-gray-500 pb-2">
                  <Users size={24} />
                </div>
                <div className="flex-1 relative">
                  <label className="absolute -top-4 left-0 text-[12px] text-gray-500 font-medium">Role</label>
                  <div className="border-b border-gray-200 border-dotted pb-2">
                    <input 
                      type="text" 
                      defaultValue="Owner" 
                      readOnly
                      className="w-full text-[16px] text-gray-800 outline-none bg-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Add PIN Code Button */}
              <div className="flex justify-center pt-4">
                <button 
                  onClick={() => setIsPinModalOpen(true)}
                  className="px-6 py-2 border border-gray-200 rounded text-[14px] font-bold text-gray-700 uppercase hover:bg-gray-50 transition-colors shadow-sm"
                >
                  ADD PIN CODE
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4">
            <button 
              onClick={() => onNavigate('employee_list')}
              className="px-6 py-2 bg-white text-gray-700 rounded text-[14px] font-bold uppercase shadow-md hover:bg-gray-50 transition-colors"
            >
              CANCEL
            </button>
            <button 
              onClick={() => onNavigate('employee_list')}
              className="px-8 py-2 bg-[#8bc34a] text-white rounded text-[14px] font-bold uppercase shadow-md hover:bg-[#7cb342] transition-colors"
            >
              SAVE
            </button>
          </div>
        </div>
      </div>

      <PinCodeModal 
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
        onConfirm={(pin) => {
          console.log('PIN set:', pin);
          setIsPinModalOpen(false);
        }}
      />
    </div>
  );
};

export default EditEmployeeView;
