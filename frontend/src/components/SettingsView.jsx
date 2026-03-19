import React, { useState, useRef, useEffect } from 'react';
import { 
  Settings, 
  Store, 
  Clock, 
  Timer, 
  CalendarCheck, 
  Printer, 
  Monitor, 
  Utensils, 
  Mail, 
  AlertTriangle, 
  Scale,
  BarChart2,
  Users,
  Package,
  CreditCard,
  FileText,
  Plus,
  GripHorizontal,
  Banknote,
  ChevronDown,
  ChevronUp,
  Trash2,
  Landmark,
  Search,
  Info,
  X,
  Image as ImageIcon,
  MapPin,
  Phone,
  Tablet
} from 'lucide-react';

const SettingsView = ({ currentPage, onNavigate }) => {
  const [selectedPaymentType, setSelectedPaymentType] = useState('Cash');
  const [isStoresExpanded, setIsStoresExpanded] = useState(false);
  const [selectedListItems, setSelectedListItems] = useState([]);
  const [isItemSelectionModalOpen, setIsItemSelectionModalOpen] = useState(false);
  const [selectedTaxItems, setSelectedTaxItems] = useState([]);
  
  const [selectedCountry, setSelectedCountry] = useState('India');
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const countryDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target)) {
        setIsCountryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const countries = [
    'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria',
    'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan',
    'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia',
    'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica',
    'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt',
    'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon',
    'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana',
    'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel',
    'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Korea, North', 'Korea, South', 'Kosovo',
    'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania',
    'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius',
    'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia',
    'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Macedonia', 'Norway', 'Oman',
    'Pakistan', 'Palau', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar',
    'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia',
    'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa',
    'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan',
    'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu',
    'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela',
    'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
  ];

  const filteredCountries = countries.filter(c => 
    c.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const [features, setFeatures] = useState({
    shifts: true,
    timeClock: true,
    openTickets: true,
    kitchenPrinters: true,
    customerDisplays: true,
    diningOptions: true,
    lowStockNotifications: true,
    negativeStockAlerts: true,
    weightBarcodes: true
  });

  const [loyaltyPoints, setLoyaltyPoints] = useState('0.00');

  const toggleFeature = (key) => {
    setFeatures(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const menuItems = [
    { 
      id: 'system_settings', 
      title: 'Settings', 
      subtitle: 'System settings', 
      icon: <Settings size={28} className="text-gray-400" />,
      items: [
        { label: 'Features', id: 'features' },
        { label: 'Billing & subscriptions', id: 'billing' },
        { label: 'Payment types', id: 'payment_types' },
        { label: 'Loyalty', id: 'loyalty' },
        { label: 'Taxes', id: 'settings_taxes' },
        { label: 'Receipt', id: 'settings_receipt' },
      ]
    },
    { 
      id: 'store_settings', 
      title: 'Stores', 
      subtitle: 'Store & POS settings', 
      icon: <Store size={28} className="text-[#5c6bc0]" />,
      items: [
        { label: 'Stores', id: 'stores' },
        { label: 'POS devices', id: 'pos_devices' },
      ]
    }
  ];

  const featureItems = [
    { key: 'shifts', label: 'Shifts', desc: 'Track cash that goes in and out of your drawer.', icon: <Clock size={20} /> },
    { key: 'timeClock', label: 'Time clock', desc: "Track employees' clock in/out time and calculate their total work hours.", icon: <Timer size={20} /> },
    { key: 'openTickets', label: 'Open tickets', desc: 'Allow to save and edit orders before completing a payment.', icon: <CalendarCheck size={20} /> },
    { key: 'kitchenPrinters', label: 'Kitchen printers', desc: 'Send orders to kitchen printer or display.', icon: <Printer size={20} /> },
    { key: 'customerDisplays', label: 'Customer displays', desc: 'Display order information to customers at the time of purchase.', icon: <Monitor size={20} /> },
    { key: 'diningOptions', label: 'Dining options', desc: 'Mark orders as dine in, takeout or for delivery.', icon: <Utensils size={20} /> },
    { key: 'lowStockNotifications', label: 'Low stock notifications', desc: 'Get daily email on items that are low or out of stock.', icon: <Mail size={20} /> },
    { key: 'negativeStockAlerts', label: 'Negative stock alerts', desc: 'Warn cashiers attempting to sell more inventory than available in stock.', icon: <AlertTriangle size={20} /> },
    { key: 'weightBarcodes', label: 'Weight embedded barcodes', desc: 'Allow to scan barcodes with embedded weight.', icon: <Scale size={20} /> },
  ];

  const renderFeatures = () => (
    <div className="flex-1 bg-white border border-gray-100 shadow-sm rounded-sm flex flex-col">
      <div className="flex-1 p-6">
        <h2 className="text-[17px] font-bold text-gray-800 mb-8 px-2">Features</h2>
        
        <div className="space-y-6">
          {featureItems.map((item) => (
            <div key={item.key} className="flex items-start gap-4 px-2 group">
              <div className="mt-1 text-gray-400 group-hover:text-gray-600 transition-colors">
                {item.icon}
              </div>
              <div className="flex-1">
                <h4 className="text-[14px] font-bold text-gray-700">{item.label}</h4>
                <p className="text-[12px] text-gray-500">
                  {item.desc} <span className="text-[#4caf50] cursor-pointer hover:underline">Learn more</span>
                </p>
              </div>
              
              <button 
                onClick={() => toggleFeature(item.key)}
                className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${features[item.key] ? 'bg-gray-400' : 'bg-gray-200'}`}
              >
                <span 
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ${features[item.key] ? 'translate-x-5' : 'translate-x-0'}`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 p-4 px-6 flex justify-end gap-6 items-center bg-gray-50/20">
        <button className="text-[13px] font-bold text-gray-600 hover:text-gray-900 transition-colors tracking-wide">
          CANCEL
        </button>
        <button className="text-[13px] font-bold text-[#4caf50] hover:text-[#388e3c] transition-colors tracking-wide">
          SAVE
        </button>
      </div>
    </div>
  );

  const renderBilling = () => (
    <div className="flex-1 flex flex-col gap-4">
      {/* Subscriptions Card */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden">
        <div className="p-6">
          <h2 className="text-[17px] font-bold text-gray-800 mb-6">Subscriptions</h2>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="mt-1 text-gray-400">
                <BarChart2 size={22} strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h4 className="text-[14px] text-gray-800 font-medium">Unlimited sales history</h4>
                <p className="text-[12px] text-gray-500 mt-0.5">View sales reports for any time period and export data to spreadsheets.</p>
              </div>
              <div className="text-[12px] text-gray-500 min-w-[120px]">14 day free trial</div>
              <button className="text-[13px] font-bold text-[#4caf50] hover:underline uppercase tracking-wider">TRY FOR FREE</button>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 text-gray-400">
                <Users size={22} strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h4 className="text-[14px] text-gray-800 font-medium">Employee management</h4>
                <p className="text-[12px] text-gray-500 mt-0.5">Manage access rights, track timecards and sales by employee.</p>
              </div>
              <div className="text-[12px] text-gray-500 min-w-[120px]">14 day free trial</div>
              <button className="text-[13px] font-bold text-[#4caf50] hover:underline uppercase tracking-wider">TRY FOR FREE</button>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 text-gray-400">
                <Package size={22} strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h4 className="text-[14px] text-gray-800 font-medium">Advanced inventory</h4>
                <p className="text-[12px] text-gray-500 mt-0.5">Create purchase orders, view inventory valuation report and manage stock.</p>
              </div>
              <div className="text-[12px] text-gray-500 min-w-[120px]">14 day free trial</div>
              <button className="text-[13px] font-bold text-[#4caf50] hover:underline uppercase tracking-wider">TRY FOR FREE</button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method Card */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm">
        <div className="p-6">
          <h2 className="text-[17px] font-bold text-gray-800 mb-6">Payment method</h2>
          <div className="flex items-center gap-4">
            <div className="text-gray-400">
              <CreditCard size={22} strokeWidth={1.5} />
            </div>
            <div className="flex-1 text-[14px] text-gray-700">No card currently on file</div>
            <button className="text-[13px] font-bold text-[#4caf50] hover:underline uppercase tracking-wider">ADD PAYMENT METHOD</button>
          </div>
        </div>
      </div>

      {/* Billing Details Card */}
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm">
        <div className="p-6">
          <h2 className="text-[17px] font-bold text-gray-800 mb-6">Billing details</h2>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-[14px] text-gray-700">Add information that will be displayed on your invoices</p>
            </div>
            <button className="text-[13px] font-bold text-[#4caf50] hover:underline uppercase tracking-wider">ADD BILLING DETAILS</button>
          </div>
        </div>
      </div>
    </div>
  );

  const handlePaymentTypeClick = (type) => {
    setSelectedPaymentType(type);
    setIsStoresExpanded(false);
    onNavigate('edit_payment_type');
  };

  const handleAddPaymentType = () => {
    setIsStoresExpanded(false);
    onNavigate('create_payment_type');
  };

  const toggleListItem = (item) => {
    setSelectedListItems(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const toggleAllItems = () => {
    if (selectedListItems.length === 2) {
      setSelectedListItems([]);
    } else {
      setSelectedListItems(['Cash', 'Card']);
    }
  };

  const renderPaymentTypes = () => (
    <div className="flex-1 bg-white border border-gray-100 shadow-sm rounded-sm p-6 flex flex-col">
      <div className="mb-8 flex items-center gap-4">
        <button 
          onClick={handleAddPaymentType}
          className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-4 py-2 rounded shadow-sm flex items-center gap-2 text-[13px] font-bold tracking-wide transition-colors"
        >
          <Plus size={18} strokeWidth={3} />
          ADD PAYMENT TYPE
        </button>

        {selectedListItems.length > 0 && (
          <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors py-2 px-3">
             <Trash2 size={20} className="text-gray-500" />
             <span className="text-[13px] font-bold tracking-wide">DELETE</span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-auto">
        <div className="border-t border-gray-100">
          <div className="flex items-center gap-6 py-4 px-2 border-b border-gray-50">
            <input 
              type="checkbox" 
              checked={selectedListItems.length === 2}
              onChange={toggleAllItems}
              className="w-5 h-5 border-2 border-gray-300 rounded cursor-pointer accent-[#8bc34a]" 
            />
            <span className="text-[14px] font-medium text-gray-500">Name</span>
          </div>
          
          <div 
            onClick={() => handlePaymentTypeClick('Cash')}
            className="flex items-center gap-6 py-4 px-2 border-b border-gray-50 group hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <input 
              type="checkbox" 
              checked={selectedListItems.includes('Cash')}
              onChange={(e) => { e.stopPropagation(); toggleListItem('Cash'); }}
              className="w-5 h-5 border-2 border-gray-300 rounded cursor-pointer accent-[#8bc34a]" 
            />
            <span className="flex-1 text-[14px] text-gray-800">Cash</span>
            <GripHorizontal size={20} className="text-gray-300 cursor-grab" />
          </div>

          <div 
            onClick={() => handlePaymentTypeClick('Card')}
            className="flex items-center gap-6 py-4 px-2 border-b border-gray-50 group hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <input 
              type="checkbox" 
              checked={selectedListItems.includes('Card')}
              onChange={(e) => { e.stopPropagation(); toggleListItem('Card'); }}
              className="w-5 h-5 border-2 border-gray-300 rounded cursor-pointer accent-[#8bc34a]" 
            />
            <span className="flex-1 text-[14px] text-gray-800">Card</span>
            <GripHorizontal size={20} className="text-gray-300 cursor-grab" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStoresSection = () => (
    <div className="flex flex-col">
      <div 
        onClick={() => setIsStoresExpanded(!isStoresExpanded)}
        className="p-6 px-8 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
      >
        <span className="text-[14px] font-bold text-gray-700">Stores</span>
        <div className="flex items-center gap-2">
          {!isStoresExpanded && <span className="text-[14px] text-gray-500">Available in all stores</span>}
          {isStoresExpanded ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
        </div>
      </div>

      {isStoresExpanded && (
        <div className="px-8 pb-6 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <input 
                type="checkbox" 
                defaultChecked 
                className="w-5 h-5 border-2 border-[#8bc34a] rounded cursor-pointer accent-[#8bc34a]" 
              />
              <span className="text-[14px] text-gray-700">Available in all stores</span>
            </div>
            
            <div className="flex items-center gap-4 ml-8">
              <input 
                type="checkbox" 
                defaultChecked 
                className="w-5 h-5 border-2 border-[#8bc34a] rounded cursor-pointer accent-[#8bc34a]" 
              />
              <span className="text-[14px] text-gray-700">Corporate</span>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-100 flex justify-end">
             <button 
               onClick={(e) => { e.stopPropagation(); setIsStoresExpanded(false); }}
               className="text-[13px] font-bold text-gray-800 hover:opacity-70 transition-opacity tracking-wide uppercase"
             >
               SHOW LESS
             </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderEditPaymentType = () => {
    const isCash = selectedPaymentType === 'Cash';
    
    return (
      <div className="flex-1 flex flex-col gap-6">
        <div className="bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden">
          <div className="p-8 flex flex-col items-center border-b border-gray-100">
            {/* Circular Icon */}
            <div className="w-32 h-32 bg-[#90a4ae] rounded-full flex items-center justify-center mb-10 shadow-inner">
              <div className="relative">
                {isCash ? (
                  <Banknote size={52} className="text-white opacity-90" strokeWidth={1.5} />
                ) : (
                  <CreditCard size={52} className="text-white opacity-90" strokeWidth={1.5} />
                )}
                {isCash && (
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-sm border-2 border-[#90a4ae] flex items-center justify-center">
                    <div className="w-3 h-2 bg-[#90a4ae]/30 rounded-[1px]" />
                  </div>
                )}
              </div>
            </div>

            <div className="w-full max-w-2xl space-y-10">
              {/* Payment Type */}
              <div className="relative group">
                <label className="text-[13px] text-gray-400 absolute -top-3 left-0 transition-all">Payment type</label>
                <div className="border-b border-gray-200 py-2 flex items-center justify-between cursor-default">
                  <span className="text-[15px] text-gray-700">{selectedPaymentType}</span>
                  <ChevronDown size={18} className="text-gray-400" />
                </div>
              </div>

              {/* Name */}
              <div className="relative group">
                <label className="text-[13px] text-gray-400 absolute -top-3 left-0 transition-all">Name</label>
                <input 
                  type="text" 
                  defaultValue={selectedPaymentType}
                  className="w-full border-b border-gray-200 py-2 text-[15px] text-[#4285f4] focus:border-[#4caf50] outline-none transition-colors"
                />
              </div>

              {/* Rounding Interval (Cash Only) */}
              {isCash && (
                <div className="relative group">
                  <label className="text-[13px] text-gray-400 absolute -top-3 left-0 transition-all">Rounding interval</label>
                  <div className="border-b border-gray-200 py-2 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors">
                    <span className="text-[15px] text-gray-700">0.01</span>
                    <ChevronDown size={18} className="text-gray-400" />
                  </div>
                  <p className="text-[11px] text-gray-400 mt-2">Cash payment amount will round to this denomination</p>
                </div>
              )}
            </div>
          </div>

          {renderStoresSection()}
        </div>

        <div className="flex justify-between items-center mt-2">
          <div>
            {!isCash && (
              <button className="bg-white border border-gray-200 text-gray-700 px-8 py-2.5 rounded shadow-sm text-[13px] font-bold tracking-wide hover:bg-gray-50 transition-colors"
              onClick={() => {
                onNavigate('payment_types');
              }}>
                DELETE
              </button>
            )}
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => onNavigate('payment_types')}
              className="bg-white border border-gray-200 text-gray-700 px-8 py-2.5 rounded shadow-sm text-[13px] font-bold tracking-wide hover:bg-gray-50 transition-colors"
            >
              CANCEL
            </button>
            <button className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-10 py-2.5 rounded shadow-sm text-[13px] font-bold tracking-wide transition-colors"
            onClick={() => {
              onNavigate('payment_types');
            }}>
              SAVE
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderCreatePaymentType = () => (
    <div className="flex-1 flex flex-col gap-6">
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden">
        <div className="p-8 flex flex-col items-center border-b border-gray-100">
          {/* Dual Icon */}
          <div className="w-32 h-32 bg-[#90a4ae] rounded-full flex items-center justify-center mb-10 shadow-inner">
            <div className="relative">
              {/* Back Icon (Banknote) */}
              <div className="absolute top-1 left-2 transform -rotate-12 translate-x-1 -translate-y-1 opacity-60">
                <Banknote size={48} className="text-white" strokeWidth={1.2} />
              </div>
              {/* Front Icon (Credit Card) */}
              <div className="relative z-10">
                <CreditCard size={56} className="text-white" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          <div className="w-full max-w-2xl space-y-10">
            {/* Payment Type */}
            <div className="relative group">
              <label className="text-[13px] text-gray-400 absolute -top-3 left-0 transition-all">Payment type</label>
              <div className="border-b border-gray-200 py-2 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors">
                <span className="text-[15px] text-gray-300 min-h-[24px]"></span>
                <ChevronDown size={18} className="text-gray-400" />
              </div>
            </div>

            {/* Name */}
            <div className="relative group">
              <label className="text-[13px] text-gray-400 absolute -top-3 left-0 transition-all">Name</label>
              <input 
                type="text" 
                placeholder=""
                className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
              />
            </div>
          </div>
        </div>

        {renderStoresSection()}
      </div>

      <div className="flex justify-end gap-4 mt-2">
        <button 
          onClick={() => onNavigate('payment_types')}
          className="bg-white border border-gray-200 text-gray-700 px-8 py-2.5 rounded shadow-sm text-[13px] font-bold tracking-wide hover:bg-gray-50 transition-colors"
        >
          CANCEL
        </button>
        <button className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-10 py-2.5 rounded shadow-sm text-[13px] font-bold tracking-wide transition-colors"
        onClick={() => {
          onNavigate('payment_types');
        }}>
          SAVE
        </button>
      </div>
    </div>
  );

  const renderLoyalty = () => (
    <div className="flex-1 flex flex-col gap-6">
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm">
        <div className="p-8">
          <h2 className="text-[20px] text-gray-800 mb-10">Loyalty settings</h2>
          
          <div className="max-w-2xl space-y-10">
            <div className="relative group">
              <label className="text-[13px] text-gray-400 absolute -top-3 left-0 transition-all">Points earning percentage</label>
              <input 
                type="text" 
                value={loyaltyPoints}
                onChange={(e) => setLoyaltyPoints(e.target.value)}
                className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
              />
              <p className="text-[12px] text-gray-500 mt-2">
                Percentage of the purchase amount to be credited to the points account of the customer
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 p-4 px-8 flex justify-end gap-10 items-center">
          <button className="text-[14px] font-bold text-gray-800 hover:opacity-70 transition-opacity tracking-wide uppercase"
           onClick={() => onNavigate('features')}>
            CANCEL
          </button>
          <button className="text-[14px] font-bold text-[#8bc34a] hover:opacity-70 transition-opacity tracking-wide uppercase">
            SAVE
          </button>
        </div>
      </div>
    </div>
  );

  const renderTaxes = () => (
    <div className="flex-1 bg-white border border-gray-100 shadow-sm rounded-sm flex flex-col items-center justify-center p-20 text-center">
      <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-8">
        <Landmark size={64} className="text-gray-400" strokeWidth={1.5} />
      </div>
      
      <h2 className="text-[24px] font-medium text-gray-800 mb-4">Taxes</h2>
      
      <p className="text-[14px] text-gray-500 max-w-md mb-8 leading-relaxed">
        Taxes can be applied to specific items and are calculated at the time of sale. <span className="text-[#8bc34a] cursor-pointer hover:underline">Learn more</span>
      </p>

      <button 
        onClick={() => onNavigate('create_tax')}
        className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-6 py-2.5 rounded shadow-sm flex items-center gap-2 text-[13px] font-bold tracking-wide transition-colors uppercase"
      >
        <Plus size={18} strokeWidth={3} />
        ADD TAX
      </button>
    </div>
  );

  const renderItemSelectionModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-[600px] rounded shadow-2xl overflow-hidden flex flex-col min-h-[500px]">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-[20px] font-medium text-gray-800">Apply tax to items</h2>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-gray-50">
          <div className="relative flex items-center group">
            <Search size={22} className="text-gray-400 absolute left-2 pointer-events-none group-focus-within:text-[#8bc34a]" />
            <input 
              type="text" 
              placeholder="Search"
              className="w-full pl-12 pr-4 py-2 text-[16px] outline-none"
              autoFocus
            />
          </div>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-auto">
          <div className="p-2 space-y-1">
             <div className="flex items-center gap-6 p-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 border-2 border-gray-300 rounded cursor-pointer accent-[#8bc34a]" 
                />
                <span className="text-[15px] text-gray-700">All items</span>
             </div>
             <div className="flex items-center gap-6 p-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 border-2 border-gray-300 rounded cursor-pointer accent-[#8bc34a]" 
                />
                <span className="text-[15px] text-gray-700">Dhosai</span>
             </div>
          </div>
        </div>

        {/* Bottom Switch */}
        <div className="p-4 border-t border-gray-50 bg-gray-50/10">
           <div className="flex items-center gap-6 px-2 py-2">
              <input 
                type="checkbox" 
                className="w-5 h-5 border-2 border-gray-300 rounded cursor-pointer accent-[#8bc34a]" 
              />
              <div className="flex items-center gap-2">
                <span className="text-[15px] text-gray-700 font-medium">New items</span>
                <Info size={18} className="text-gray-300" />
              </div>
           </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-gray-100 flex justify-end gap-10 items-center px-8">
          <button 
             onClick={() => setIsItemSelectionModalOpen(false)}
             className="text-[14px] font-bold text-gray-800 hover:opacity-70 transition-opacity tracking-wide uppercase"
          >
            CANCEL
          </button>
          <button 
             onClick={() => setIsItemSelectionModalOpen(false)}
             className="text-[14px] font-bold text-[#8bc34a] hover:opacity-70 transition-opacity tracking-wide uppercase"
          >
            DONE
          </button>
        </div>
      </div>
    </div>
  );

  const renderCreateTax = () => (
    <div className="flex-1 flex flex-col gap-6 relative">
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-8">
        <div className="max-w-2xl space-y-12">
          {/* Name */}
          <div className="relative group">
            <label className="text-[28px] text-gray-400 transition-all absolute top-2 left-0 pointer-events-none group-focus-within:text-[13px] group-focus-within:-top-4">Name</label>
            <input 
              type="text" 
              className="w-full border-b border-gray-200 py-2 text-[28px] text-gray-800 focus:border-[#4caf50] outline-none transition-all placeholder:opacity-0 focus:pt-6"
              autoFocus
            />
          </div>

          {/* Tax rate */}
          <div className="relative group pt-4">
            <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Tax rate, %</label>
            <input 
              type="text" 
              className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors h-[41px]"
            />
          </div>

          {/* Type */}
          <div className="relative group pt-4">
            <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Type</label>
            <div className="border-b border-gray-200 py-2 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors">
              <span className="text-[15px] text-gray-700">Included in the price</span>
              <ChevronDown size={18} className="text-gray-400" />
            </div>
          </div>

          {/* Apply tax to items */}
          <div className="pt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[15px] text-gray-700">Apply tax to items</span>
              <button 
                onClick={() => setIsItemSelectionModalOpen(true)}
                className="text-[13px] font-bold text-[#8bc34a] hover:opacity-70 transition-opacity uppercase tracking-wide"
              >
                SELECT
              </button>
            </div>
            <p className="text-[14px] text-gray-400">No items selected</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-2">
        <button 
          onClick={() => onNavigate('settings_taxes')}
          className="bg-white border border-gray-200 text-gray-700 px-10 py-2.5 rounded shadow-sm text-[13px] font-bold tracking-wide hover:bg-gray-50 transition-colors uppercase"
        >
          CANCEL
        </button>
        <button 
          onClick={() => onNavigate('settings_taxes')}
          className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-12 py-2.5 rounded shadow-sm text-[13px] font-bold tracking-wide transition-colors uppercase shadow-[0_2px_5px_rgba(139,195,74,0.4)]"
        >
          SAVE
        </button>
      </div>
      {isItemSelectionModalOpen && renderItemSelectionModal()}
    </div>
  );

  const renderReceiptSettings = () => (
    <div className="flex-1 flex flex-col gap-6">
      <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-8">
        <h2 className="text-[20px] text-gray-800 mb-10">Receipt settings</h2>
        
        <div className="max-w-2xl space-y-12">
          {/* Logo Section */}
          <div className="space-y-4">
            <h3 className="text-[14px] text-gray-700 font-medium">Logo</h3>
            <div className="flex gap-8">
              <div className="space-y-2">
                <span className="text-[12px] text-gray-400">Emailed receipt</span>
                <div className="w-[160px] h-[160px] bg-gray-50 border border-gray-100 rounded flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
                  <ImageIcon size={64} className="text-gray-300" strokeWidth={1} />
                </div>
              </div>
              <div className="space-y-2">
                <span className="text-[12px] text-gray-400">Printed receipt</span>
                <div className="w-[160px] h-[160px] bg-gray-50 border border-gray-100 rounded flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
                  <ImageIcon size={64} className="text-gray-300" strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="relative group">
            <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Header</label>
            <textarea 
              className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors min-h-[41px] resize-none"
              rows="1"
            />
            <div className="text-[11px] text-gray-400 mt-1 text-right">0 / 500</div>
          </div>

          {/* Footer */}
          <div className="relative group">
            <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Footer</label>
            <textarea 
              className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors min-h-[41px] resize-none"
              rows="1"
            />
            <div className="text-[11px] text-gray-400 mt-1 text-right">0 / 500</div>
          </div>

          {/* Toggles */}
          <div className="space-y-8 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-[15px] text-gray-700">Show customer info</span>
              <button 
                className="relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-gray-200 transition-colors duration-200 focus:outline-none"
              >
                <span className="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 translate-x-0" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[15px] text-gray-700">Show comments</span>
              <button 
                className="relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-gray-200 transition-colors duration-200 focus:outline-none"
              >
                <span className="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 translate-x-0" />
              </button>
            </div>
          </div>

          {/* Language */}
          <div className="relative group pt-4">
            <label className="text-[13px] text-gray-400 absolute -top-1 left-0 transition-all">Receipt language</label>
            <div className="border-b border-gray-200 py-2 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors h-[41px]">
              <span className="text-[15px] text-gray-800">English</span>
              <ChevronDown size={18} className="text-gray-400" />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-12 pt-6 flex justify-end gap-10 items-center">
          <button className="text-[14px] font-bold text-gray-800 hover:opacity-70 transition-opacity tracking-wide uppercase">
            CANCEL
          </button>
          <button className="text-[14px] font-bold text-[#8bc34a] hover:opacity-70 transition-opacity tracking-wide uppercase">
            SAVE
          </button>
        </div>
      </div>
    </div>
  );

  const renderStores = () => (
    <div className="flex-1 bg-white border border-gray-100 shadow-sm rounded-sm p-6 flex flex-col min-h-[400px]">
      <div className="mb-10">
        <button 
          onClick={() => onNavigate('create_store')}
          className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-6 py-2.5 rounded shadow-sm flex items-center gap-2 text-[13px] font-bold tracking-wide transition-colors uppercase"
        >
          <Plus size={18} strokeWidth={3} />
          ADD STORE
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="w-full">
          {/* Table Headers */}
          <div className="grid grid-cols-[1fr_1fr_120px] pb-4 px-2 border-b border-gray-100 mb-2">
            <span className="text-[13px] font-medium text-gray-400">Name</span>
            <span className="text-[13px] font-medium text-gray-400">Address</span>
            <span className="text-[13px] font-medium text-gray-400 text-right">Number of POS</span>
          </div>
          
          {/* Table Row */}
          <div className="grid grid-cols-[1fr_1fr_120px] py-4 px-2 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer group">
            <span className="text-[15px] text-gray-800">Corporate</span>
            <span className="text-[15px] text-gray-800"></span>
            <span className="text-[15px] text-gray-800 text-right">1</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCreateStore = () => (
    <div className="flex-1 bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden flex flex-col">
      <div className="flex-1 p-8 flex flex-col items-center">
        {/* Circular Icon */}
        <div className="w-24 h-24 bg-[#7986cb] rounded-full flex items-center justify-center mb-10 shadow-inner">
          <Store size={48} className="text-white opacity-90" strokeWidth={1.5} />
        </div>

        <div className="w-full max-w-lg space-y-12">
          {/* Name */}
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Name"
              className="w-full border-b border-gray-200 py-2 text-[24px] text-gray-800 placeholder:text-gray-400 focus:border-[#4caf50] outline-none transition-all"
              autoFocus
            />
          </div>

          {/* Address Section */}
          <div className="space-y-8">
            <div className="flex items-end gap-4 relative">
              <MapPin size={20} className="text-gray-400 mb-2" />
              <div className="flex-1 relative group">
                <input 
                  type="text" 
                  placeholder="Address"
                  className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 ml-9">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="City"
                  className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors"
                />
              </div>
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="State"
                  className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 ml-9">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Postal code"
                  className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors"
                />
              </div>
              <div className="relative group" ref={countryDropdownRef}>
                <label className="text-[12px] text-gray-400 absolute -top-4 left-0">Country</label>
                <div 
                  onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                  className="border-b border-gray-200 py-2 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors"
                >
                  <span className="text-[15px] text-gray-700">{selectedCountry}</span>
                  <ChevronDown size={18} className="text-gray-400" />
                </div>

                {isCountryDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 shadow-xl rounded-sm z-[110] flex flex-col max-h-[300px]">
                    <div className="p-2 border-b border-gray-100">
                      <div className="relative flex items-center">
                        <Search size={16} className="absolute left-2 text-gray-400" />
                        <input 
                          type="text" 
                          placeholder="Search countries" 
                          value={countrySearch}
                          onChange={(e) => setCountrySearch(e.target.value)}
                          className="w-full pl-8 pr-2 py-1.5 text-[14px] outline-none"
                          autoFocus
                        />
                      </div>
                    </div>
                    <div className="overflow-y-auto flex-1 custom-scrollbar">
                      {filteredCountries.map(country => (
                        <div 
                          key={country}
                          onClick={() => {
                            setSelectedCountry(country);
                            setIsCountryDropdownOpen(false);
                            setCountrySearch('');
                          }}
                          className={`px-4 py-2.5 text-[14px] cursor-pointer hover:bg-gray-50 transition-colors ${country === selectedCountry ? 'bg-gray-100 font-medium text-[#4caf50]' : 'text-gray-700'}`}
                        >
                          {country}
                        </div>
                      ))}
                      {filteredCountries.length === 0 && (
                        <div className="px-4 py-8 text-center text-gray-400 text-[13px]">
                          No countries found
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Phone Section */}
          <div className="flex items-end gap-4 relative">
            <Phone size={20} className="text-gray-400 mb-2" />
            <div className="flex-1 relative group">
              <input 
                type="text" 
                placeholder="Phone"
                className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors"
              />
            </div>
          </div>

          {/* Description Section */}
          <div className="flex items-end gap-4 relative">
            <FileText size={20} className="text-gray-400 mb-2" />
            <div className="flex-1 relative group">
              <input 
                type="text" 
                placeholder="Description"
                className="w-full border-b border-gray-200 py-2 text-[15px] text-gray-800 focus:border-[#4caf50] outline-none transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 p-4 px-8 flex justify-end gap-10 items-center">
        <button 
          onClick={() => onNavigate('stores')}
          className="text-[14px] font-bold text-gray-800 hover:opacity-70 transition-opacity tracking-wide uppercase"
        >
          CANCEL
        </button>
        <button 
          onClick={() => onNavigate('stores')}
          className="text-[14px] font-bold text-[#8bc34a] hover:opacity-70 transition-opacity tracking-wide uppercase"
        >
          SAVE
        </button>
      </div>
    </div>
  );

  const renderPosDevices = () => (
    <div className="flex-1 bg-white border border-gray-100 shadow-sm rounded-sm p-6 flex flex-col min-h-[400px]">
      <div className="mb-10">
        <button 
          onClick={() => onNavigate('create_pos')}
          className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-6 py-2.5 rounded shadow-sm flex items-center gap-2 text-[13px] font-bold tracking-wide transition-colors uppercase"
        >
          <Plus size={18} strokeWidth={3} />
          ADD POS
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="w-full">
          {/* Table Headers */}
          <div className="grid grid-cols-[48px_1fr_1fr] pb-4 px-2 border-b border-gray-100 mb-2">
            <div className="flex items-center">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#4caf50] focus:ring-[#4caf50]" />
            </div>
            <span className="text-[13px] font-medium text-gray-400">Name</span>
            <span className="text-[13px] font-medium text-gray-400 text-right">Status</span>
          </div>
          
          {/* Table Row */}
          <div className="grid grid-cols-[48px_1fr_1fr] py-4 px-2 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer group">
            <div className="flex items-center">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#4caf50] focus:ring-[#4caf50]" />
            </div>
            <span className="text-[15px] text-gray-800">POS 1</span>
            <span className="text-[15px] text-gray-500 text-right">Not activated</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCreatePos = () => (
    <div className="flex-1 bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden flex flex-col">
      <div className="flex-1 p-8 flex flex-col items-center">
        {/* Circular Icon */}
        <div className="w-24 h-24 bg-[#7986cb] rounded-full flex items-center justify-center mb-10 shadow-inner">
          <Tablet size={48} className="text-white opacity-90" strokeWidth={1.5} />
        </div>

        <div className="w-full max-w-lg space-y-12">
          {/* Name */}
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Name"
              className="w-full border-b border-gray-200 py-2 text-[24px] text-gray-800 placeholder:text-gray-400 focus:border-[#4caf50] outline-none transition-all"
              autoFocus
            />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 p-4 px-8 flex justify-end gap-10 items-center">
        <button 
          onClick={() => onNavigate('pos_devices')}
          className="text-[14px] font-bold text-gray-800 hover:opacity-70 transition-opacity tracking-wide uppercase"
        >
          CANCEL
        </button>
        <button 
          onClick={() => onNavigate('pos_devices')}
          className="text-[14px] font-bold text-[#8bc34a] hover:opacity-70 transition-opacity tracking-wide uppercase"
        >
          SAVE
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentPage) {
      case 'billing': return renderBilling();
      case 'payment_types': return renderPaymentTypes();
      case 'edit_payment_type': return renderEditPaymentType();
      case 'create_payment_type': return renderCreatePaymentType();
      case 'loyalty': return renderLoyalty();
      case 'settings_taxes': return renderTaxes();
      case 'create_tax': return renderCreateTax();
      case 'settings_receipt': return renderReceiptSettings();
      case 'stores': return renderStores();
      case 'create_store': return renderCreateStore();
      case 'pos_devices': return renderPosDevices();
      case 'create_pos': return renderCreatePos();
      default: return renderFeatures();
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-full bg-gray-50/20 p-1">
      {/* Left Column: Category Menu */}
      <div className="w-full lg:w-[340px] flex flex-col gap-4">
        {menuItems.map((menu) => (
          <div key={menu.id} className="bg-white border border-gray-100 shadow-sm rounded-sm">
            <div className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center flex-shrink-0">
                {menu.icon}
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-gray-800">{menu.title}</h3>
                <p className="text-[11px] text-gray-400">{menu.subtitle}</p>
              </div>
            </div>
            <div className="border-t border-gray-50">
              {menu.items.map((item) => {
                const isActive = item.id === currentPage || 
                               (['settings', 'features'].includes(currentPage) && item.id === 'features') ||
                               (['edit_payment_type', 'create_payment_type'].includes(currentPage) && item.id === 'payment_types') ||
                               (['create_tax'].includes(currentPage) && item.id === 'settings_taxes');
                return (
                  <div 
                    key={item.id} 
                    onClick={() => onNavigate(item.id)}
                    className={`px-4 py-3 text-[13px] border-b border-gray-50 last:border-0 cursor-pointer transition-colors ${isActive ? 'bg-gray-50 text-[#4caf50] font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Right Column: Detail View */}
      {renderContent()}
    </div>
  );
};

export default SettingsView;
