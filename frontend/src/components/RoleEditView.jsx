import React, { useState, useEffect } from 'react';
import { Tablet, LineChart, Trash2 } from 'lucide-react';

const RoleEditView = ({ role, onNavigate }) => {
  const [roleName, setRoleName] = useState(role?.role || '');
  const [posAccess, setPosAccess] = useState(role ? true : false);
  const [backOfficeAccess, setBackOfficeAccess] = useState(role ? (role.role !== 'Cashier') : false);

  useEffect(() => {
    setRoleName(role?.role || '');
    setPosAccess(role ? true : false);
    setBackOfficeAccess(role ? (role.role !== 'Cashier') : false);
  }, [role]);

  const isOwner = role?.role === 'Owner';

  return (
    <div className="flex flex-col h-full bg-white font-sans relative">

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#f5f5f5] p-4 lg:p-8 flex justify-center relative">
        <div className="w-full max-w-[600px] h-fit relative z-10">
          <div className="bg-white rounded shadow-[0_2px_5px_rgba(0,0,0,0.1),0_2px_5px_rgba(0,0,0,0.2)] overflow-hidden">
            <div className="p-8 space-y-10">

              {/* Name Field */}
              <div className="relative pt-4">
                <label className="absolute top-0 left-0 text-[12px] text-gray-500 font-medium">Name</label>
                <div className="border-b border-gray-300 pb-2">
                  <input
                    type="text"
                    value={roleName}
                    onChange={(e) => setRoleName(e.target.value)}
                    className="w-full text-[24px] text-gray-800 outline-none bg-transparent"
                    readOnly={isOwner}
                  />
                </div>
              </div>

              {/* POS Section */}
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#009688] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Tablet size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-[18px] text-gray-800 font-normal">POS</h3>
                    <p className="text-[14px] text-gray-500 leading-tight">
                      Employees can log in to the app using personal PIN code
                    </p>
                  </div>
                </div>
                <div className="pt-2">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={posAccess}
                      disabled={isOwner}
                      onChange={() => setPosAccess(!posAccess)}
                    />
                    <div className={`w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-0 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${isOwner ? 'opacity-50' : 'peer-checked:bg-[#8bc34a]'}`}></div>
                  </label>
                </div>
              </div>

              {/* Back Office Section */}
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#03a9f4] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <LineChart size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-[18px] text-gray-800 font-normal">Back office</h3>
                    <p className="text-[14px] text-gray-500 leading-tight">
                      Employees can log in to the back office using their email and password
                    </p>
                  </div>
                </div>
                <div className="pt-2">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={backOfficeAccess}
                      disabled={isOwner}
                      onChange={() => setBackOfficeAccess(!backOfficeAccess)}
                    />
                    <div className={`w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-0 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${isOwner ? 'opacity-50' : 'peer-checked:bg-[#8bc34a]'}`}></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-100 p-4 flex justify-between items-center bg-white">
              <div className="flex-1">
                {!isOwner && (
                  <button className="text-gray-500 hover:text-red-500 transition-colors p-2">
                    <Trash2 size={24} />
                  </button>
                )}
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => onNavigate('access_rights')}
                  className="px-4 py-2 text-gray-700 text-[14px] font-bold uppercase hover:bg-gray-50 rounded transition-colors"
                >
                  CANCEL
                </button>
                <button
                  onClick={() => onNavigate('access_rights')}
                  className="px-4 py-2 text-[#8bc34a] text-[14px] font-bold uppercase hover:bg-green-50 rounded transition-colors"
                >
                  SAVE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleEditView;
