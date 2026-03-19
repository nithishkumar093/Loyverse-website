import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import websiteLogo from './assets/logo.png';
import SummaryCards from './components/SummaryCards';
import SalesChart from './components/SalesChart';
import Toolbar from './components/Toolbar';
import SalesTable from './components/SalesTable';
import Pagination from './components/Pagination';
import SalesByItemView from './components/SalesByItemView';
import InventoryView from './components/InventoryView';
import AccountView from './components/AccountView';
import SettingsView from './components/SettingsView';
import CustomersView from './components/CustomersView';
import SalesByCategoryView from './components/SalesByCategoryView';
import SalesByEmployeeView from './components/SalesByEmployeeView';
import SalesByPaymentTypeView from './components/SalesByPaymentTypeView';
import ReceiptsView from './components/ReceiptsView';
import SalesByModifierView from './components/SalesByModifierView';
import DiscountsView from './components/DiscountsView';
import TaxesView from './components/TaxesView';
import ItemListView from './components/ItemListView';
import CreateItemView from './components/CreateItemView';
import ImportItemsView from './components/ImportItemsView';
import CategoryListView from './components/CategoryListView';
import CreateCategoryView from './components/CreateCategoryView';
import ModifiersView from './components/ModifiersView';
import CreateModifierView from './components/CreateModifierView';
import CreateDiscountView from './components/CreateDiscountView';
import EmployeeListView from './components/EmployeeListView';
import CalendarPopover from './components/CalendarPopover';
import SessionPickerPopover from './components/SessionPickerPopover';
import EmployeePickerPopover from './components/EmployeePickerPopover';
import EditEmployeeView from './components/EditEmployeeView';
import AccessRightsView from './components/AccessRightsView';
import RoleEditView from './components/RoleEditView';
import AppsView from './components/AppsView';
import AccessTokensView from './components/AccessTokensView';
import { salesData } from './data/mockData';
import { Calendar, Clock, User, ChevronLeft, ChevronRight, Menu, Plus, X } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState('summary');
  const [currentRole, setCurrentRole] = useState(null);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  const handleNavigate = (page, data = null) => {
    setCurrentPage(page);
    if (data) setCurrentRole(data);
  };

  // Filter States
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isSessionPickerOpen, setIsSessionPickerOpen] = useState(false);
  const [isEmployeePickerOpen, setIsEmployeePickerOpen] = useState(false);

  const [selectedDateRange, setSelectedDateRange] = useState({
    start: new Date(2026, 1, 13), // Feb 13
    end: new Date(2026, 2, 14)    // Mar 14
  });

  const [session, setSession] = useState({
    type: 'all_day',
    start: '00:00',
    end: '23:00'
  });

  const [selectedEmployees, setSelectedEmployees] = useState(['all']);

  // Filter Refs
  const datePickerRef = useRef(null);
  const sessionPickerRef = useRef(null);
  const employeePickerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
        setIsDatePickerOpen(false);
      }
      if (sessionPickerRef.current && !sessionPickerRef.current.contains(event.target)) {
        setIsSessionPickerOpen(false);
      }
      if (employeePickerRef.current && !employeePickerRef.current.contains(event.target)) {
        setIsEmployeePickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSidebar = () => setIsSidebarExpanded(!isSidebarExpanded);

  const renderContent = () => {
    if (currentPage === 'summary') {
      return (
        <>
          <div className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-hidden mb-6">
            <SummaryCards />
            <SalesChart />
          </div>

          <div className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden">
            <Toolbar />
            <SalesTable data={salesData} />
            <Pagination />
          </div>
        </>
      );
    } else if (currentPage === 'items') {
      return <SalesByItemView />;
    } else if (currentPage === 'inventory') {
      return <InventoryView />;
    } else if (currentPage === 'sales_category') {
      return <SalesByCategoryView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'sales_employee') {
      return <SalesByEmployeeView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'sales_payment') {
      return <SalesByPaymentTypeView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'receipts') {
      return <ReceiptsView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'modifier') {
      return <SalesByModifierView />;
    } else if (currentPage === 'discounts' || currentPage === 'discounts_items') {
      return <DiscountsView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'discount_create') {
      return <CreateDiscountView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'taxes') {
      return <TaxesView />;
    } else if (currentPage === 'item_list') {
      return <ItemListView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'item_create') {
      return <CreateItemView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'item_import') {
      return <ImportItemsView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'categories') {
      return <CategoryListView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'category_create') {
      return <CreateCategoryView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'modifiers') {
      return <ModifiersView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'modifier_create') {
      return <CreateModifierView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'access_rights') {
      return <AccessRightsView onNavigate={handleNavigate} />;
    } else if (currentPage === 'edit_role') {
      return <RoleEditView role={currentRole} onNavigate={handleNavigate} />;
    } else if (currentPage === 'add_role') {
      return <RoleEditView role={null} onNavigate={handleNavigate} />;
    } else if (['customers', 'create_customer', 'import_customers'].includes(currentPage)) {
      return <CustomersView currentPage={currentPage} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'employee_list') {
      return <EmployeeListView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'edit_employee') {
      return <EditEmployeeView onNavigate={setCurrentPage} />;
    } else if (currentPage === 'apps') {
      return <AppsView />;
    } else if (['access_tokens', 'create_access_token'].includes(currentPage)) {
      return <AccessTokensView currentPage={currentPage} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'account') {
      return <AccountView />;
    } else if (['settings', 'features', 'billing', 'loyalty', 'payment_types', 'edit_payment_type', 'create_payment_type', 'settings_taxes', 'settings_receipt', 'create_tax', 'stores', 'create_store', 'pos_devices', 'create_pos'].includes(currentPage)) {
      return <SettingsView currentPage={currentPage} onNavigate={setCurrentPage} />;
    }
    return <div className="p-8 text-center text-gray-500">Coming Soon...</div>;
  };

  const getHeaderTitle = () => {
    switch (currentPage) {
      case 'summary': return 'Sales summary';
      case 'receipts': return 'Receipts';
      case 'items': return 'Sales by item';
      case 'modifier': return 'Sales by modifier';
      case 'discounts':
      case 'discounts_items':
        return 'Discounts';
      case 'discount_create': return 'Create discount';
      case 'taxes': return 'Taxes';
      case 'customers': return 'Customer base';
      case 'create_customer': return 'Create customer';
      case 'import_customers': return 'Import customers';
      case 'sales_category': return 'Sales by category';
      case 'sales_employee': return 'Sales by employee';
      case 'sales_payment': return 'Sales by payment type';
      case 'inventory': return 'Inventory management';
      case 'employee_list': return 'Employee list';
      case 'access_rights': return 'Access rights';
      case 'apps': return 'Apps';
      case 'access_tokens': return 'Access tokens';
      case 'create_access_token': return 'Create access token';
      case 'settings_taxes': return 'Taxes';
      case 'create_tax': return 'Create tax';
      case 'settings_receipt': return 'Receipt';
      case 'stores': return 'Stores';
      case 'create_store': return 'Create store';
      case 'pos_devices': return 'POS devices';
      case 'create_pos': return 'Create POS';
      case 'settings': return 'Settings';
      case 'features': return 'Features';
      case 'billing': return 'Billing & subscriptions';
      case 'payment_types': return 'Payment types';
      case 'edit_payment_type': return 'Edit payment type';
      case 'create_payment_type': return 'Create payment type';
      case 'loyalty': return 'Loyalty';
      case 'account': return 'Account';
      case 'item_list': return 'Item list';
      case 'item_create': return 'Create item';
      case 'item_import': return 'Import items';
      case 'categories': return 'Categories';
      case 'category_create': return 'Create category';
      case 'modifiers': return 'Modifiers';
      case 'modifier_create': return 'Create modifier';
      case 'edit_role': return 'Edit role';
      case 'add_role': return 'Add role';
      case 'edit_employee': return 'Edit employee';
      default: return 'Dashboard';
    }
  };

  const formatDate = (date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getHeaderDate = () => {
    return `${formatDate(selectedDateRange.start)} - ${formatDate(selectedDateRange.end)}`;
  };


  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      {/* Mobile Overlay */}
      {isSidebarExpanded && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300"
          onClick={toggleSidebar}
        />
      )}

      <Sidebar 
        onNavigate={setCurrentPage} 
        currentPage={currentPage} 
        isExpanded={isSidebarExpanded}
        onToggle={toggleSidebar}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header Bar */}
        <header className="bg-[#cddc39] text-white flex items-center px-4 py-3 shadow-md h-14 z-20 sticky top-0">
            <button onClick={toggleSidebar}>
              <Menu size={24} className="mr-4 text-white" />
            </button>
            <h1 className="text-xl font-medium flex-1">
              {getHeaderTitle()}
            </h1>

            {/* Logo in Right Corner */}
            <div className="flex items-center">
              <div className="w-16 h-16 bg-transparent flex items-center justify-center p-0 overflow-hidden">
                <img src={websiteLogo} alt="Logo" className="w-full h-full object-contain" />
              </div>
            </div>
          </header>

        {/* Filters Section - Hidden on Account and Item/Category management Pages */}
        {currentPage !== 'account' &&
          currentPage !== 'item_list' &&
          currentPage !== 'item_create' &&
          currentPage !== 'item_import' &&
          currentPage !== 'categories' &&
          currentPage !== 'category_create' &&
          currentPage !== 'modifiers' &&
          currentPage !== 'modifier_create' &&
          currentPage !== 'discounts_items' &&
          currentPage !== 'discount_create' &&
          currentPage !== 'employee_list' &&
          currentPage !== 'edit_employee' &&
          currentPage !== 'access_rights' &&
          currentPage !== 'edit_role' &&
          currentPage !== 'add_role' &&
          currentPage !== 'inventory' &&
          currentPage !== 'customers' &&
          currentPage !== 'create_customer' &&
          currentPage !== 'import_customers' &&
          currentPage !== 'apps' &&
          currentPage !== 'access_tokens' &&
          currentPage !== 'create_access_token' &&
          currentPage !== 'stores' &&
          currentPage !== 'create_store' &&
          currentPage !== 'pos_devices' &&
          currentPage !== 'create_pos' && (
            <div className="bg-gray-50 border-b border-gray-200 px-4 lg:px-8 py-3 flex items-center space-x-2 lg:space-x-4 sticky top-14 z-40 shadow-sm transition-all duration-300 overflow-x-auto no-scrollbar">
              {/* Date Range Picker */}
              <div className="relative" ref={datePickerRef}>
                <div
                  onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                  className="flex items-center bg-white border border-gray-200 rounded px-3 py-1.5 cursor-pointer hover:bg-gray-50 shadow-sm transition-colors group"
                >
                  <ChevronLeft size={18} className="text-gray-400 mr-2 hover:text-[#4caf50]" onClick={(e) => e.stopPropagation()} />
                  <div className="flex items-center text-sm text-gray-700">
                    <Calendar size={18} className="text-gray-400 mr-2" />
                    <span className="font-medium">{getHeaderDate()}</span>
                  </div>
                  <ChevronRight size={18} className="text-gray-400 ml-2 hover:text-[#4caf50]" onClick={(e) => e.stopPropagation()} />
                </div>

                {isDatePickerOpen && (
                  <CalendarPopover
                    selectedRange={selectedDateRange}
                    onApply={(range) => {
                      setSelectedDateRange(range);
                      setIsDatePickerOpen(false);
                    }}
                    onClose={() => setIsDatePickerOpen(false)}
                  />
                )}
              </div>

              {/* Session Picker */}
              <div className="relative" ref={sessionPickerRef}>
                <div
                  onClick={() => setIsSessionPickerOpen(!isSessionPickerOpen)}
                  className="flex items-center bg-white border border-gray-200 rounded px-3 py-1.5 cursor-pointer hover:bg-gray-50 shadow-sm transition-colors group"
                >
                  <Clock size={18} className="text-gray-400 mr-2" />
                  <span className="text-sm text-gray-700 font-medium whitespace-nowrap">
                    {session.type === 'all_day' ? 'All day' : `${session.start} - ${session.end}`}
                  </span>
                  <div className="ml-4 text-[10px] text-gray-400 transition-transform group-hover:text-gray-600">▼</div>
                </div>

                {isSessionPickerOpen && (
                  <SessionPickerPopover
                    sessionData={session}
                    onApply={(newSession) => {
                      setSession(newSession);
                      setIsSessionPickerOpen(false);
                    }}
                    onClose={() => setIsSessionPickerOpen(false)}
                  />
                )}
              </div>

              {/* Employee Picker */}
              <div className="relative" ref={employeePickerRef}>
                <div
                  onClick={() => setIsEmployeePickerOpen(!isEmployeePickerOpen)}
                  className="flex items-center bg-white border border-gray-200 rounded px-3 py-1.5 cursor-pointer hover:bg-gray-50 shadow-sm transition-colors group"
                >
                  <User size={18} className="text-gray-400 mr-2" />
                  <span className="text-sm text-gray-700 font-medium whitespace-nowrap">
                    {selectedEmployees.includes('all') ? 'All employees' : 'None selected'}
                  </span>
                  <div className="ml-4 text-[10px] text-gray-400 transition-transform group-hover:text-gray-600">▼</div>
                </div>

                {isEmployeePickerOpen && (
                  <EmployeePickerPopover
                    selectedEmployeeIds={selectedEmployees}
                    onApply={(newSelection) => {
                      setSelectedEmployees(newSelection);
                      setIsEmployeePickerOpen(false);
                    }}
                    onClose={() => setIsEmployeePickerOpen(false)}
                  />
                )}
              </div>
            </div>
          )}

        {/* Dashboard Content */}
        <main
          className="flex-1 overflow-y-auto relative"
          style={{
            backgroundImage: (currentPage !== 'account' && currentPage !== 'edit_employee' && currentPage !== 'access_rights' && currentPage !== 'edit_role' && currentPage !== 'add_role') ? 'linear-gradient(rgba(249, 250, 251, 0.9), rgba(249, 250, 251, 0.9)), url("/assets/landing_bg.png")' : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        >
          <div className={`${(currentPage !== 'edit_employee' && currentPage !== 'edit_role' && currentPage !== 'add_role') ? 'p-4 lg:p-6' : ''} h-full relative z-10`}>
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
