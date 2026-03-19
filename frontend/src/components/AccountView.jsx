import React, { useState } from 'react';
import { Pencil, ChevronDown, Eye, EyeOff, Search, X } from 'lucide-react';

const AccountView = () => {
  const [showVerifyPasswordModal, setShowVerifyPasswordModal] = useState(false);
  const [showCurrencyModal, setShowCurrencyModal] = useState(false);
  const [showTimezoneModal, setShowTimezoneModal] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("Indian Rupee (INR)");
  const [selectedTimezone, setSelectedTimezone] = useState("Asia/Kolkata");

  const currencies = [
    { name: "Afghan Afghani", code: "AFN" },
    { name: "Albanian Lek", code: "ALL" },
    { name: "Algerian Dinar", code: "DZD" },
    { name: "Angolan Kwanza", code: "AOA" },
    { name: "Argentine Peso", code: "ARS" },
    { name: "Armenian Dram", code: "AMD" },
    { name: "Aruban Florin", code: "AWG" },
    { name: "Australian Dollar", code: "AUD" },
    { name: "Azerbaijani Manat", code: "AZN" },
    { name: "Bahamian Dollar", code: "BSD" },
    { name: "Bahraini Dinar", code: "BHD" },
    { name: "Bangladeshi Taka", code: "BDT" },
    { name: "Barbadian Dollar", code: "BBD" },
    { name: "Belize Dollar", code: "BZD" },
    { name: "Bermudan Dollar", code: "BMD" },
    { name: "Bhutanese Ngultrum", code: "BTN" },
    { name: "Bolivian Boliviano", code: "BOB" },
    { name: "Bosnia-Herzegovina Convertible Mark", code: "BAM" },
    { name: "Botswanan Pula", code: "BWP" },
    { name: "Brazilian Real", code: "BRL" },
    { name: "British Pound", code: "GBP" },
    { name: "Brunei Dollar", code: "BND" },
    { name: "Bulgarian Lev", code: "BGN" },
    { name: "Burundian Franc", code: "BIF" },
    { name: "Cambodian Riel", code: "KHR" },
    { name: "Canadian Dollar", code: "CAD" },
    { name: "Cape Verdean Escudo", code: "CVE" },
    { name: "Caribbean Guilder", code: "XCG" },
    { name: "Cayman Islands Dollar", code: "KYD" },
    { name: "Central African CFA Franc", code: "XAF" },
    { name: "CFP Franc", code: "XPF" },
    { name: "Chilean Peso", code: "CLP" },
    { name: "Chinese Yuan", code: "CNY" },
    { name: "Colombian Peso", code: "COP" },
    { name: "Comorian Franc", code: "KMF" },
    { name: "Congolese Franc", code: "CDF" },
    { name: "Costa Rican Colón", code: "CRC" },
    { name: "Croatian Kuna", code: "HRK" },
    { name: "Cuban Peso", code: "CUP" },
    { name: "Czech Koruna", code: "CZK" },
    { name: "Danish Krone", code: "DKK" },
    { name: "Djiboutian Franc", code: "DJF" },
    { name: "Dominican Peso", code: "DOP" },
    { name: "East Caribbean Dollar", code: "XCD" },
    { name: "Egyptian Pound", code: "EGP" },
    { name: "Eritrean Nakfa", code: "ERN" },
    { name: "Ethiopian Birr", code: "ETB" },
    { name: "Euro", code: "EUR" },
    { name: "Falkland Islands Pound", code: "FKP" },
    { name: "Fijian Dollar", code: "FJD" },
    { name: "Gambian Dalasi", code: "GMD" },
    { name: "Georgian Lari", code: "GEL" },
    { name: "Ghanaian Cedi", code: "GHS" },
    { name: "Gibraltar Pound", code: "GIP" },
    { name: "Haitian Gourde", code: "HTG" },
    { name: "Honduran Lempira", code: "HNL" },
    { name: "Hong Kong Dollar", code: "HKD" },
    { name: "Hungarian Forint", code: "HUF" },
    { name: "Icelandic Króna", code: "ISK" },
    { name: "Indian Rupee", code: "INR" },
    { name: "Indonesian Rupiah", code: "IDR" },
    { name: "Iraqi Dinar", code: "IQD" },
    { name: "Israeli New Shekel", code: "ILS" },
    { name: "Jamaican Dollar", code: "JMD" },
    { name: "Japanese Yen", code: "JPY" },
    { name: "Jordanian Dinar", code: "JOD" },
    { name: "Kazakhstani Tenge", code: "KZT" },
    { name: "Kenyan Shilling", code: "KES" },
    { name: "Kuwaiti Dinar", code: "KWD" },
    { name: "Kyrgyzstani Som", code: "KGS" },
    { name: "Laotian Kip", code: "LAK" },
    { name: "Lebanese Pound", code: "LBP" },
    { name: "Lesotho Loti", code: "LSL" },
    { name: "Liberian Dollar", code: "LRD" },
    { name: "Libyan Dinar", code: "LYD" },
    { name: "Macanese Pataca", code: "MOP" },
    { name: "Macedonian Denar", code: "MKD" },
    { name: "Malagasy Ariary", code: "MGA" },
    { name: "Malawian Kwacha", code: "MWK" },
    { name: "Malaysian Ringgit", code: "MYR" },
    { name: "Maldivian Rufiyaa", code: "MVR" },
    { name: "Mauritanian Ouguiya", code: "MRU" },
    { name: "Mauritian Rupee", code: "MUR" },
    { name: "Mexican Peso", code: "MXN" },
    { name: "Moldovan Leu", code: "MDL" },
    { name: "Mongolian Tugrik", code: "MNT" },
    { name: "Moroccan Dirham", code: "MAD" },
    { name: "Mozambican Metical", code: "MZN" },
    { name: "Myanmar Kyat", code: "MMK" },
    { name: "Namibian Dollar", code: "NAD" }
  ];

  const timezones = [
    { label: "(UTC-12:00) International Date Line West" },
    { label: "(UTC-11:00) Coordinated Universal Time -11" },
    { label: "(UTC-10:00) Hawaii" },
    { label: "(UTC-09:00) Alaska" },
    { label: "(UTC-08:00) Pacific Time (US and Canada)" },
    { label: "(UTC-08:00) Baja California" },
    { label: "(UTC-07:00) Mountain Time (US and Canada)" },
    { label: "(UTC-07:00) Chihuahua, La Paz, Mazatlan" },
    { label: "(UTC-07:00) Arizona" },
    { label: "(UTC-06:00) Saskatchewan" },
    { label: "(UTC-06:00) Central America" },
    { label: "(UTC-06:00) Central Time (US and Canada)" },
    { label: "(UTC-06:00) Guadalajara, Mexico City, Monterrey" },
    { label: "(UTC-05:00) Eastern Time (US and Canada)" },
    { label: "(UTC-05:00) Bogota, Lima, Quito" },
    { label: "(UTC-05:00) Indiana (East)" },
    { label: "(UTC-04:30) Caracas" },
    { label: "(UTC-04:00) Atlantic Time (Canada)" },
    { label: "(UTC-04:00) Cuiaba" },
    { label: "(UTC-04:00) Santiago" },
    { label: "(UTC-04:00) Georgetown, La Paz, Manaus, San Juan" },
    { label: "(UTC-04:00) Asuncion" },
    { label: "(UTC-03:30) Newfoundland" },
    { label: "(UTC-03:00) Brasilia" },
    { label: "(UTC-03:00) Greenland" },
    { label: "(UTC-03:00) Montevideo" },
    { label: "(UTC-03:00) Cayenne, Fortaleza" },
    { label: "(UTC-03:00) Buenos Aires" },
    { label: "(UTC-02:00) Mid-Atlantic" },
    { label: "(UTC-01:00) Azores" },
    { label: "(UTC-01:00) Cabo Verde Is." },
    { label: "(UTC+00:00) Dublin, Edinburgh, Lisbon, London" },
    { label: "(UTC+00:00) Monrovia, Reykjavik" },
    { label: "(UTC+00:00) Casablanca" },
    { label: "(UTC+00:00) Coordinated Universal Time" },
    { label: "(UTC+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague" },
    { label: "(UTC+01:00) Sarajevo, Skopje, Warsaw, Zagreb" },
    { label: "(UTC+01:00) Brussels, Copenhagen, Madrid, Paris" },
    { label: "(UTC+01:00) West Central Africa" },
    { label: "(UTC+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna" },
    { label: "(UTC+01:00) Windhoek" },
    { label: "(UTC+03:00) Minsk" },
    { label: "(UTC+02:00) Cairo" },
    { label: "(UTC+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius" },
    { label: "(UTC+02:00) Athens, Bucharest" },
    { label: "(UTC+02:00) Jerusalem" },
    { label: "(UTC+02:00) Amman" },
    { label: "(UTC+02:00) Beirut" },
    { label: "(UTC+02:00) Harare, Pretoria" },
    { label: "(UTC+02:00) Damascus" },
    { label: "(UTC+02:00) Istanbul" },
    { label: "(UTC+03:00) Kuwait, Riyadh" },
    { label: "(UTC+03:00) Baghdad" },
    { label: "(UTC+03:00) Nairobi" },
    { label: "(UTC+02:00) Kaliningrad" },
    { label: "(UTC+03:30) Tehran" },
    { label: "(UTC+03:00) Moscow, St. Petersburg, Volgograd" },
    { label: "(UTC+04:00) Abu Dhabi, Muscat" },
    { label: "(UTC+04:00) Baku" },
    { label: "(UTC+04:00) Yerevan" },
    { label: "(UTC+04:00) Tbilisi" },
    { label: "(UTC+04:00) Port Louis" },
    { label: "(UTC+04:30) Kabul" },
    { label: "(UTC+05:00) Tashkent" },
    { label: "(UTC+05:00) Islamabad, Karachi" },
    { label: "(UTC+05:30) Chennai, Kolkata, Mumbai, New Delhi" },
    { label: "(UTC+05:30) Sri Jayawardenepura" },
    { label: "(UTC+05:45) Kathmandu" },
    { label: "(UTC+05:00) Ekaterinburg" },
    { label: "(UTC+06:00) Astana" },
    { label: "(UTC+06:00) Dhaka" },
    { label: "(UTC+06:30) Yangon (Rangoon)" },
    { label: "(UTC+06:00) Novosibirsk" },
    { label: "(UTC+07:00) Bangkok, Hanoi, Jakarta" },
    { label: "(UTC+07:00) Krasnoyarsk" },
    { label: "(UTC+08:00) Beijing, Chongqing, Hong Kong, Urumqi" },
    { label: "(UTC+08:00) Kuala Lumpur, Singapore" },
    { label: "(UTC+08:00) Taipei" },
    { label: "(UTC+08:00) Perth" },
    { label: "(UTC+08:00) Ulaanbaatar" },
    { label: "(UTC+08:00) Irkutsk" },
    { label: "(UTC+09:00) Seoul" },
    { label: "(UTC+09:00) Osaka, Sapporo, Tokyo" },
    { label: "(UTC+09:30) Darwin" },
    { label: "(UTC+09:30) Adelaide" },
    { label: "(UTC+09:00) Yakutsk" },
    { label: "(UTC+10:00) Canberra, Melbourne, Sydney" },
    { label: "(UTC+10:00) Brisbane" },
    { label: "(UTC+10:00) Hobart" },
    { label: "(UTC+10:00) Guam, Port Moresby" },
    { label: "(UTC+10:00) Vladivostok" },
    { label: "(UTC+11:00) Solomon Is., New Caledonia" },
    { label: "(UTC+10:00) Magadan" },
    { label: "(UTC+12:00) Fiji" },
    { label: "(UTC+12:00) Auckland, Wellington" },
    { label: "(UTC+12:00) Coordinated Universal Time +12" },
    { label: "(UTC+13:00) Nuku'alofa" },
    { label: "(UTC+13:00) Samoa" }
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6 font-sans relative">
      <div className="max-w-[580px] mx-auto pt-4 pb-20">
        <div className="bg-white rounded shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] overflow-hidden">
          <div className="p-8 space-y-10">
            
            {/* Business Name Field */}
            <div className="flex flex-col space-y-1">
              <label className="text-[11px] text-gray-500 font-normal uppercase tracking-wider">Business name</label>
              <div className="relative border-b border-gray-200 pb-1">
                <input 
                  type="text" 
                  defaultValue="Corporate" 
                  className="w-full text-[15px] text-gray-800 outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="flex flex-col space-y-1">
              <label className="text-[11px] text-gray-500 font-normal uppercase tracking-wider">Email</label>
              <div className="relative border-b border-gray-200 pb-1 flex items-center justify-between group">
                <input 
                  type="email" 
                  defaultValue="nktheboss2004@gmail.com" 
                  readOnly 
                  className="w-full text-[15px] text-gray-800 outline-none bg-transparent"
                />
                <button 
                  className="text-gray-400 hover:text-gray-700 transition-colors"
                  onClick={() => setShowVerifyPasswordModal(true)}
                >
                  <Pencil size={18} />
                </button>
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col space-y-1">
              <label className="text-[11px] text-gray-500 font-normal uppercase tracking-wider">Password</label>
              <div className="relative border-b border-dotted border-gray-300 pb-1 flex items-center justify-between group">
                <input 
                  type="password" 
                  defaultValue="••••••••" 
                  readOnly 
                  className="w-full text-[15px] text-gray-800 outline-none bg-transparent tracking-widest"
                />
                <button 
                  className="text-gray-400 hover:text-gray-700 transition-colors"
                  onClick={() => setShowVerifyPasswordModal(true)}
                >
                  <Pencil size={18} />
                </button>
              </div>
            </div>

            {/* Currency Dropdown */}
            <div className="flex flex-col space-y-1">
              <label className="text-[11px] text-gray-500 font-normal uppercase tracking-wider">Currency</label>
              <div 
                className="relative border-b border-gray-200 pb-1 flex items-center justify-between cursor-pointer group"
                onClick={() => setShowCurrencyModal(true)}
              >
                <div className="text-[15px] text-gray-800">{selectedCurrency}</div>
                 <ChevronDown size={14} className="text-gray-400" />
              </div>
            </div>

            {/* Use Paise Toggle */}
            <div className="flex items-center justify-between py-2">
              <div className="text-[15px] text-gray-800">Use paise</div>
              <div className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-9 h-3.5 bg-gray-200 rounded-full peer peer-checked:bg-[#4caf50]/40 transition-all"></div>
                <div className="absolute w-5 h-5 bg-white border border-gray-100 rounded-full shadow-sm -left-0.5 peer-checked:translate-x-4.5 peer-checked:bg-[#4caf50] transition-all duration-200"></div>
              </div>
            </div>

            {/* Timezone Dropdown */}
            <div className="flex flex-col space-y-1">
              <label className="text-[11px] text-gray-500 font-normal uppercase tracking-wider">Timezone</label>
              <div 
                className="relative border-b border-gray-200 pb-1 flex items-center justify-between cursor-pointer group"
                onClick={() => setShowTimezoneModal(true)}
              >
                <div className="text-[15px] text-gray-800">{selectedTimezone}</div>
                <ChevronDown size={14} className="text-gray-400" />
              </div>
            </div>

            {/* UI Language Dropdown */}
            <div className="flex flex-col space-y-1">
              <label className="text-[11px] text-gray-500 font-normal uppercase tracking-wider">UI language</label>
              <div className="relative border-b border-gray-200 pb-1 flex items-center justify-between cursor-pointer group">
                <div className="text-[15px] text-gray-800">English</div>
                <ChevronDown size={14} className="text-gray-400" />
              </div>
            </div>

            {/* Delete Account Section */}
            <div className="pt-4 border-t border-gray-100">
               <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[14px] text-gray-800 font-medium mb-1">Delete account</div>
                    <div className="text-[13px] text-gray-500 font-normal">You can permanently delete your Loyverse account and all its data</div>
                  </div>
                  <button className="text-[#4caf50] text-[13px] font-medium uppercase tracking-wider hover:bg-green-50 px-2 py-1 rounded transition-colors pr-2">
                    DELETE
                  </button>
               </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end space-x-2 mt-4 px-1">
          <button className="px-6 py-2 text-[13px] font-medium text-gray-700 uppercase bg-white border border-transparent rounded hover:bg-gray-100 transition-colors">
            CANCEL
          </button>
          <button className="px-6 py-2 text-[13px] font-medium text-white uppercase bg-[#8bc34a] rounded shadow-[0_1px_3px_rgba(0,0,0,0.2)] hover:bg-[#7cb342] transition-colors">
            SAVE
          </button>
        </div>
      </div>

      {/* Password Verification Modal */}
      {showVerifyPasswordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[200] anim-fade-in">
          <div className="bg-white rounded shadow-2xl w-full max-w-[440px] p-8 anim-slide-up">
            <h2 className="text-[20px] font-medium text-gray-900 mb-6">Enter your password</h2>
            <p className="text-[14px] text-gray-600 mb-10 leading-relaxed font-normal">
              For security reasons, please enter your password to continue
            </p>
            
            <div className="relative border-b border-gray-300 pb-1 mb-8">
              <label className="absolute -top-5 left-0 text-[11px] text-gray-400 font-normal">Password</label>
              <input 
                type={passwordVisible ? "text" : "password"} 
                className="w-full text-[15px] text-gray-800 outline-none bg-transparent pr-10"
                autoFocus
                placeholder="Password"
              />
              <button 
                className="absolute right-0 bottom-2 text-gray-500 hover:text-gray-800 transition-colors"
                onClick={() => setPasswordVisible(!passwordVisible)}
              >
                {passwordVisible ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>

            <div className="flex justify-end space-x-2">
              <button 
                className="px-4 py-2 text-[13px] font-medium text-gray-700 uppercase hover:bg-gray-100 rounded transition-colors"
                onClick={() => setShowVerifyPasswordModal(false)}
              >
                CANCEL
              </button>
              <button 
                className="px-4 py-2 text-[13px] font-medium text-gray-300 uppercase cursor-not-allowed"
                disabled
              >
                CONTINUE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Currency Selection Modal */}
      {showCurrencyModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-[200] anim-fade-in">
          <div className="bg-white rounded shadow-2xl w-full max-w-[400px] max-h-[80vh] flex flex-col anim-slide-up">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
               <div className="flex items-center space-x-3 text-gray-500 w-full px-2">
                  <Search size={20} />
                  <input 
                    type="text" 
                    placeholder="Search" 
                    className="w-full outline-none text-gray-800"
                    autoFocus
                  />
               </div>
               <button onClick={() => setShowCurrencyModal(false)} className="text-gray-400 hover:text-gray-700 p-1">
                  <X size={20} />
               </button>
            </div>
            
            <div className="flex-1 overflow-y-auto pt-2 pb-4 scrollbar-thin">
               {currencies.map((currency) => {
                 const fullName = `${currency.name} (${currency.code})`;
                 const isSelected = selectedCurrency === fullName;
                 return (
                   <div 
                     key={currency.code}
                     className={`px-6 py-2.5 text-[15px] cursor-pointer transition-colors ${isSelected ? 'bg-[#1976d2] text-white' : 'text-gray-800 hover:bg-gray-100'}`}
                     onClick={() => {
                        setSelectedCurrency(fullName);
                        setShowCurrencyModal(false);
                     }}
                   >
                     {fullName}
                   </div>
                 );
               })}
            </div>
          </div>
        </div>
      )}

      {/* Timezone Selection Modal */}
      {showTimezoneModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-[200] anim-fade-in">
          <div className="bg-white rounded shadow-2xl w-full max-w-[440px] max-h-[80vh] flex flex-col anim-slide-up">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
               <div className="flex items-center space-x-3 text-gray-500 w-full px-2">
                  <Search size={20} />
                  <input 
                    type="text" 
                    placeholder="Search" 
                    className="w-full outline-none text-gray-800 font-normal"
                    autoFocus
                  />
               </div>
               <button onClick={() => setShowTimezoneModal(false)} className="text-gray-400 hover:text-gray-700 p-1">
                  <X size={20} />
               </button>
            </div>
            
            <div className="flex-1 overflow-y-auto pt-2 pb-4 scrollbar-thin">
               {timezones.map((tz, index) => {
                 const isSelected = selectedTimezone === tz.label;
                 return (
                   <div 
                     key={index}
                     className={`px-6 py-2.5 text-[15px] cursor-pointer transition-colors ${isSelected ? 'bg-[#1976d2] text-white' : 'text-gray-800 hover:bg-gray-100'}`}
                     onClick={() => {
                        setSelectedTimezone(tz.label);
                        setShowTimezoneModal(false);
                     }}
                   >
                     {tz.label}
                   </div>
                 );
               })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountView;
