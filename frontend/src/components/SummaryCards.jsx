import React from 'react';
import { Info } from 'lucide-react';

const SummaryCard = ({ title, value, subtext, subColor, isFirst }) => {
  return (
    <div className={`p-6 bg-white border border-gray-100 flex-1 min-w-[200px] ${isFirst ? 'border-l-4 border-l-green-600' : ''}`}>
      <div className="flex items-center space-x-2 mb-2 text-gray-600">
        <span className="text-sm font-medium">{title}</span>
        <Info size={14} className="text-gray-400" />
      </div>
      <div className="text-2xl font-normal text-gray-900 mb-1">{value}</div>
      <div className={`text-xs ${subColor}`}>
        {subtext}
      </div>
    </div>
  );
};

const SummaryCards = () => {
  const cards = [
    { title: 'Gross sales', value: '₹100.00', subtext: '+₹100.00 (+100%)', subColor: 'text-green-600', isFirst: true },
    { title: 'Refunds', value: '₹0.00', subtext: '₹0.00 (0%)', subColor: 'text-gray-400' },
    { title: 'Discounts', value: '₹0.00', subtext: '₹0.00 (0%)', subColor: 'text-gray-400' },
    { title: 'Net sales', value: '₹100.00', subtext: '+₹100.00 (+100%)', subColor: 'text-green-600' },
    { title: 'Gross profit', value: '-₹25.00', subtext: '₹25.00 (-100%)', subColor: 'text-red-500' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 border-b border-gray-200">
      {cards.map((card, index) => (
        <SummaryCard key={index} {...card} />
      ))}
    </div>
  );
};

export default SummaryCards;
