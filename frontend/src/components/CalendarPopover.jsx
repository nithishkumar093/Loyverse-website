import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';

const CalendarPopover = ({ selectedRange, onApply, onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date(selectedRange.end.getFullYear(), selectedRange.end.getMonth(), 1));
  const [tempRange, setTempRange] = useState({ 
    start: selectedRange.start, 
    end: selectedRange.end 
  });
  const [selecting, setSelecting] = useState('start');

  const formatDateInput = (date) => {
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
  };

  const [startInput, setStartInput] = useState(formatDateInput(selectedRange.start));
  const [endInput, setEndInput] = useState(formatDateInput(selectedRange.end));

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const presets = [
    'Today', 'Yesterday', 'Last 7 days', 'Last 30 days', 'This month', 'Last month', 'Custom range'
  ];

  const parseDate = (value) => {
    const parts = value.split('/');
    if (parts.length === 3) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const year = parseInt(parts[2], 10);
      const date = new Date(year, month, day);
      if (date.getFullYear() === year && date.getMonth() === month && date.getDate() === day) {
        return date;
      }
    }
    return null;
  };

  const handleDayClick = (day) => {
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    
    if (selecting === 'start') {
      setTempRange({ start: clickedDate, end: clickedDate });
      setStartInput(formatDateInput(clickedDate));
      setEndInput(formatDateInput(clickedDate));
      setSelecting('end');
    } else {
      if (clickedDate < tempRange.start) {
        setTempRange({ start: clickedDate, end: tempRange.start });
        setStartInput(formatDateInput(clickedDate));
        setEndInput(formatDateInput(tempRange.start));
      } else {
        setTempRange({ ...tempRange, end: clickedDate });
        setEndInput(formatDateInput(clickedDate));
      }
      setSelecting('start');
    }
  };

  const handleManualInput = (type, value) => {
    if (type === 'start') {
      setStartInput(value);
      const parsed = parseDate(value);
      if (parsed) {
        setTempRange(prev => ({ ...prev, start: parsed }));
        if (parsed > tempRange.end) setTempRange(prev => ({ ...prev, end: parsed }));
      }
    } else {
      setEndInput(value);
      const parsed = parseDate(value);
      if (parsed) {
        setTempRange(prev => ({ ...prev, end: parsed }));
        if (parsed < tempRange.start) setTempRange(prev => ({ ...prev, start: parsed }));
      }
    }
  };

  const isDateSelected = (day) => {
    if (!day) return false;
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date.getTime() === tempRange.start.getTime() || date.getTime() === tempRange.end.getTime();
  };

  const isDateInRange = (day) => {
    if (!day) return false;
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date > tempRange.start && date < tempRange.end;
  };

  return (
    <div className="absolute top-full left-0 mt-1 w-[550px] bg-white rounded shadow-2xl border border-gray-200 flex flex-row overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
      {/* Presets Sidebar */}
      <div className="w-1/3 border-r border-gray-100 py-2">
        {presets.map((preset) => (
          <button
            key={preset}
            className={`w-full text-left px-6 py-2.5 text-[14px] transition-colors ${
              preset === 'Custom range' 
                ? 'text-[#4caf50] bg-gray-50 font-medium' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {preset}
          </button>
        ))}
      </div>

      {/* Calendar Section */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Date Inputs at Top */}
        <div className="flex gap-8 p-6 pb-2">
          <div className="flex-1">
            <label className="block text-[12px] text-gray-400 mb-1">Start date</label>
            <input 
              type="text"
              value={startInput}
              onChange={(e) => handleManualInput('start', e.target.value)}
              className="w-full text-[15px] text-gray-800 pb-1 border-b border-gray-200 outline-none focus:border-[#4caf50] transition-colors bg-transparent"
            />
          </div>
          <div className="flex-1">
            <label className="block text-[12px] text-gray-400 mb-1">End date</label>
            <input 
              type="text"
              value={endInput}
              onChange={(e) => handleManualInput('end', e.target.value)}
              className="w-full text-[15px] text-gray-800 pb-1 border-b border-gray-200 outline-none focus:border-[#4caf50] transition-colors bg-transparent"
            />
          </div>
        </div>

        <div className="p-6 pt-4 flex flex-col flex-1">
          {/* Month Navigation */}
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-[16px] font-medium text-gray-800">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h3>
          <div className="flex items-center gap-4">
            <button onClick={prevMonth} className="text-gray-400 hover:text-gray-600 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextMonth} className="text-gray-400 hover:text-gray-600 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Days of Week */}
        <div className="grid grid-cols-7 mb-2">
          {daysOfWeek.map(day => (
            <div key={day} className="text-center text-[11px] font-bold text-gray-400 tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-y-1">
          {days.map((day, idx) => {
            const selected = isDateSelected(day);
            const inRange = isDateInRange(day);

            return (
              <div key={idx} className="h-10 flex items-center justify-center relative group">
                {inRange && day && (
                  <div className="absolute inset-0 bg-green-50" />
                )}
                {day && (
                  <button
                    onClick={() => handleDayClick(day)}
                    className={`relative z-10 w-8 h-8 rounded-full text-[13px] transition-all flex items-center justify-center
                      ${selected 
                        ? 'bg-[#4caf50] text-white font-bold' 
                        : 'text-gray-700 hover:bg-gray-100'
                      }`}
                  >
                    {day}
                  </button>
                )}
              </div>
            );
          })}
        </div>
        </div>

        {/* Info Banner at Bottom */}
        <div className="bg-gray-50/50 p-4 border-t border-gray-100 flex gap-3 text-[13px] text-gray-500 leading-relaxed">
          <Info size={18} className="text-gray-400 shrink-0 mt-0.5" />
          <p>
            Your access to sales data is limited to the past 31 days. <span className="text-[#4caf50] cursor-pointer hover:underline">Start free trial for unlimited sales history</span> to analyze data for any period of time.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="p-4 pt-2 flex items-center justify-end gap-3 text-[13px] font-bold uppercase tracking-wide">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => onApply(tempRange)}
            className="px-4 py-2 text-[#4caf50] hover:bg-green-50 rounded transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default CalendarPopover;
