import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  BarChart2, 
  Tag, 
  Package, 
  User, 
  Users, 
  Puzzle, 
  Settings, 
  ShoppingBag,
  ChevronDown,
  ChevronUp,
  Contact,
  ShieldCheck,
  LayoutGrid,
  Key,
  Info,
  MessageSquare,
  LifeBuoy
} from 'lucide-react';

const Sidebar = ({ onNavigate, currentPage, isExpanded, onToggle }) => {
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [openSubMenus, setOpenSubMenus] = useState({});
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setActiveSubMenu(null);
        setShowAccountMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSubMenu = (id) => {
    setOpenSubMenus(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const menuItems = [
    { 
      id: 'reports', 
      label: 'Reports', 
      icon: <BarChart2 size={20} />, 
      subItems: [
        { label: 'Sales summary', id: 'summary' },
        { label: 'Sales by item', id: 'items' },
        { label: 'Sales by category', id: 'sales_category' },
        { label: 'Sales by employee', id: 'sales_employee' },
        { label: 'Sales by payment type', id: 'sales_payment' },
        { label: 'Receipts', id: 'receipts' },
        { label: 'Sales by modifier', id: 'modifier' },
        { label: 'Discounts', id: 'discounts' },
        { label: 'Taxes', id: 'taxes' },
      ]
    },
    { 
      id: 'items', 
      label: 'Items', 
      icon: <ShoppingBag size={20} />, 
      subItems: [
        { label: 'Item list', id: 'item_list' },
        { label: 'Categories', id: 'categories' },
        { label: 'Modifiers', id: 'modifiers' },
        { label: 'Discounts', id: 'discounts_items' },
      ]
    },
    { 
      id: 'inventory', 
      label: 'Inventory management', 
      icon: <Package size={20} /> 
    },
    { 
      id: 'employees', 
      label: 'Employees', 
      icon: <Contact size={20} className="text-[#00897b]" />, 
      subItems: [
        { label: 'Employee list', id: 'employee_list' },
        { label: 'Access rights', id: 'access_rights' },
      ]
    },
    { 
      id: 'customers', 
      label: 'Customers', 
      icon: <Users size={20} className="text-[#5c6bc0]" /> 
    },
    { 
      id: 'integrations', 
      label: 'Integrations', 
      icon: <Puzzle size={20} className="text-[#8d6e63]" />, 
      subItems: [
        { label: 'Apps', id: 'apps' },
        { label: 'Access tokens', id: 'access_tokens' },
      ]
    },
    { 
      id: 'settings', 
      label: 'Settings', 
      icon: <Settings size={20} className="text-[#607d8b]" />
    },
  ];

  const renderMenuItem = (item) => {
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isSubMenuOpen = openSubMenus[item.id];
    const isMainActive = currentPage === item.id || (hasSubItems && item.subItems.some(sub => sub.id === currentPage));

    return (
      <div key={item.id} className="w-full">
        <button 
          onClick={() => {
            if (hasSubItems) {
              if (isExpanded) {
                toggleSubMenu(item.id);
              } else {
                setActiveSubMenu(activeSubMenu === item.id ? null : item.id);
              }
            } else {
              onNavigate(item.id);
              setActiveSubMenu(null);
            }
          }}
          className={`w-full flex items-center py-3 px-4 transition-all duration-200 group ${isMainActive ? 'bg-gray-50 border-l-4 border-[#4caf50] -ml-[0px] pl-[12px]' : ''}`}
        >
          <div className={`${isMainActive ? 'text-[#4caf50]' : 'text-gray-500'} flex-shrink-0 transition-transform`}>
            {item.icon}
          </div>
          {isExpanded && (
            <span className={`ml-4 flex-1 text-left text-[14px] font-medium ${isMainActive ? 'text-gray-900' : 'text-gray-700'}`}>
              {item.label}
            </span>
          )}
          {isExpanded && hasSubItems && (
            <div className="text-gray-400">
              {isSubMenuOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
          )}
        </button>

        {/* Floating Sub-menu for Collapsed Sidebar */}
        {!isExpanded && hasSubItems && activeSubMenu === item.id && (
          <div className="absolute left-full top-0 w-60 z-[100] pl-0 animate-in fade-in slide-in-from-left-2 duration-200">
            <div className="bg-white border border-gray-100 shadow-2xl py-2 rounded-sm overflow-hidden min-w-[200px]">
              {item.subItems.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => {
                    onNavigate(sub.id);
                    setActiveSubMenu(null);
                  }}
                  className={`w-full text-left px-6 py-2.5 text-[14px] transition-colors ${currentPage === sub.id ? 'text-[#4caf50] font-semibold' : 'text-gray-700'}`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Inline Sub-menu for Expanded Sidebar */}
        {isExpanded && hasSubItems && isSubMenuOpen && (
          <div className="bg-gray-50/50 transition-all duration-300">
            {item.subItems.map((sub) => (
              <button
                key={sub.id}
                onClick={() => onNavigate(sub.id)}
                className={`w-full text-left pl-14 pr-4 py-2 text-[13px] transition-colors ${currentPage === sub.id ? 'text-[#4caf50] font-semibold' : 'text-gray-600'}`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div 
      ref={sidebarRef}
      className={`
        ${isExpanded ? 'w-64' : 'w-16'} 
        h-screen sticky top-0 bg-white border-r border-gray-100 flex flex-col py-0 flex-shrink-0 transition-all duration-300 shadow-sm z-30 overflow-y-auto no-scrollbar
        max-lg:fixed max-lg:left-0 max-lg:top-0 max-lg:h-full max-lg:z-50 max-lg:shadow-2xl
        ${!isExpanded && 'max-lg:-translate-x-full'}
      `}
    >
      {/* User Selection */}
      <div 
        className={`p-4 border-b border-gray-50 flex items-center space-x-3 cursor-pointer relative group ${!isExpanded && 'justify-center px-0'}`}
        onClick={() => setShowAccountMenu(!showAccountMenu)}
      >
        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 border border-gray-200">
          <User size={22} className="text-gray-400" />
        </div>
        {isExpanded && (
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-gray-800 truncate">Owner</div>
            <div className="text-[11px] text-gray-400 truncate">nktheboss2004@gmail.com</div>
          </div>
        )}
        {isExpanded && <ChevronDown size={14} className="text-gray-400 mt-1" />}

        {showAccountMenu && (
          <div className={`fixed ${isExpanded ? 'left-60' : 'left-14'} top-16 w-48 bg-white border border-gray-200 shadow-2xl z-[150] py-2 rounded-lg animate-in fade-in zoom-in duration-200`}>
            <div 
              className="px-4 py-2.5 text-sm text-gray-700 cursor-pointer flex items-center gap-3 transition-colors"
              onClick={(e) => { e.stopPropagation(); onNavigate('account'); setShowAccountMenu(false); }}
            >
              <User size={16} className="text-gray-400" />
              Account
            </div>
            <div className="border-t border-gray-100 my-2"></div>
            <div 
              className="px-4 py-2.5 text-sm text-[#f44336] cursor-pointer flex items-center gap-3 transition-colors"
              onClick={(e) => { e.stopPropagation(); setShowAccountMenu(false); }}
            >
              <ShoppingBag size={16} />
              Sign out
            </div>
          </div>
        )}
      </div>
      
      {/* Main Menu Items */}
      <div className="w-full flex-1 flex flex-col py-2 overflow-y-auto no-scrollbar">
        {menuItems.map(renderMenuItem)}
      </div>
    </div>
  );
};

export default Sidebar;
