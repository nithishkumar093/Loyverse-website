import React from 'react';

const SalesTable = ({ data }) => {
  const formatCurrency = (value) => {
    const isNegative = value < 0;
    const absValue = Math.abs(value).toFixed(2);
    return `${isNegative ? '-' : ''}₹${absValue}`;
  };

  return (
    <div className="overflow-x-auto bg-white">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr className="bg-white">
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Gross sales</th>
            <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Refunds</th>
            <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Discounts</th>
            <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Net sales</th>
            <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Cost of goods</th>
            <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Gross profit</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.date}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">{formatCurrency(row.grossSales)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">{formatCurrency(row.refunds)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">{formatCurrency(row.discounts)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">{formatCurrency(row.netSales)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">{formatCurrency(row.costOfGoods)}</td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-medium ${row.grossProfit < 0 ? 'text-gray-900' : 'text-gray-900'}`}>{formatCurrency(row.grossProfit)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesTable;
