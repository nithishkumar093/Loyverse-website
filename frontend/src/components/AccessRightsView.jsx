import React from 'react';
import { Users, ChevronLeft, ChevronRight } from 'lucide-react';

const AccessRightsView = ({ onNavigate }) => {
  const roles = [
    { 
      role: 'Owner', 
      access: 'Back office and POS', 
      employees: 1, 
      color: '#ffa726', // Orange
      iconColor: 'white'
    },
    { 
      role: 'Administrator', 
      access: 'Back office and POS', 
      employees: 0, 
      color: '#9c27b0', // Purple
      iconColor: 'white'
    },
    { 
      role: 'Manager', 
      access: 'Back office and POS', 
      employees: 0, 
      color: '#1e88e5', // Blue
      iconColor: 'white'
    },
    { 
      role: 'Cashier', 
      access: 'POS', 
      employees: 0, 
      color: '#00897b', // Teal
      iconColor: 'white'
    }
  ];

  return (
    <div className="flex-1 font-sans p-6 lg:p-10">
      <div className="bg-white rounded shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] overflow-hidden">
        {/* Toolbar */}
        <div className="p-6">
          <button 
            onClick={() => onNavigate('add_role')}
            className="bg-[#8bc34a] text-white px-4 py-2 rounded text-[14px] font-medium uppercase shadow-sm hover:bg-[#7cb342] transition-colors flex items-center"
          >
            <span className="text-[20px] mr-2 font-light">+</span> ADD ROLE
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 w-16">
                  <div className="w-[18px] h-[18px] border-2 border-gray-300 rounded-sm cursor-pointer hover:border-gray-400"></div>
                </th>
                <th className="px-6 py-4 text-[13px] font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-[13px] font-medium text-gray-500 uppercase tracking-wider">Access</th>
                <th className="px-6 py-4 text-[13px] font-medium text-gray-500 uppercase tracking-wider text-right">Employees</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role, index) => (
                <tr 
                  key={index} 
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors group cursor-pointer"
                  onClick={() => onNavigate('edit_role', role)}
                >
                  <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                    <div className="w-[18px] h-[18px] border-2 border-gray-300 rounded-sm cursor-pointer hover:border-gray-400"></div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm"
                        style={{ backgroundColor: role.color }}
                      >
                        <Users size={20} className="text-white opacity-90" />
                      </div>
                      <span className="text-[15px] text-gray-800 font-normal">{role.role}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[15px] text-gray-700">
                    {role.access}
                  </td>
                  <td className="px-6 py-4 text-[15px] text-gray-800 text-right pr-12">
                    {role.employees}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 flex items-center border-t border-gray-100 bg-gray-50/30">
          <div className="flex items-center space-x-0 border border-gray-200 rounded overflow-hidden">
            <button className="p-2.5 text-gray-500 hover:bg-gray-100 transition-colors border-r border-gray-200 bg-white">
              <ChevronLeft size={18} />
            </button>
            <button className="p-2.5 text-gray-500 hover:bg-gray-100 transition-colors bg-white">
              <ChevronRight size={18} />
            </button>
          </div>
          
          <div className="ml-8 flex items-center text-[14px] text-gray-600">
            <span>Page:</span>
            <div className="mx-2 px-3 py-1 bg-white border border-gray-300 rounded text-gray-800 focus-within:border-[#4caf50] transition-colors">
              <input type="text" defaultValue="1" className="w-4 outline-none text-center bg-transparent" />
            </div>
            <span className="ml-1 tracking-tight">of 1</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessRightsView;
