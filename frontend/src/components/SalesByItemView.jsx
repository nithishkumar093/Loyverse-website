import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { chartItemData, topItemsData, itemSalesData } from '../data/mockData';
import Toolbar from './Toolbar';
import Pagination from './Pagination';

const SalesByItemView = () => {
  return (
    <div className="flex flex-col space-y-6">
      <div className="flex bg-white rounded-sm shadow-sm border border-gray-200 overflow-hidden min-h-[400px]">
        {/* Top 5 Items */}
        <div className="w-1/3 border-r border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-gray-700 text-sm font-medium">Top 5 items</h3>
            <span className="text-gray-400 text-xs uppercase">Net sales</span>
          </div>
          <div className="space-y-4">
            {topItemsData.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-700">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.netSales}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sales Chart */}
        <div className="w-2/3 p-6 pt-2">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-gray-700 text-sm font-medium">Sales by item chart</h3>
            <div className="flex space-x-8">
                <div className="flex items-center space-x-2">
                    <span className="text-gray-500 text-xs">Line</span>
                    <div className="text-[10px] text-gray-400">▼</div>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="text-gray-500 text-xs">Days</span>
                    <div className="text-[10px] text-gray-400">▼</div>
                </div>
            </div>
          </div>
          <div className="h-64 pt-8">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartItemData}>
                <CartesianGrid vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#666' }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#666' }}
                  tickFormatter={(value) => `₹${value}.00`}
                />
                <Tooltip 
                    content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                            return (
                                <div className="bg-white p-2 border border-gray-200 shadow-lg rounded">
                                    <p className="text-[10px] text-gray-500">{label}</p>
                                    <p className="text-[10px] font-bold text-gray-700">Dhosai</p>
                                    <p className="text-[10px] font-bold text-gray-700">₹{payload[0].value}.00</p>
                                </div>
                            );
                        }
                        return null;
                    }}
                />
                <Line 
                  type="linear" 
                  dataKey="value" 
                  stroke="#5e7d8a" 
                  strokeWidth={2} 
                  dot={{ r: 4, fill: '#5e7d8a', strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#5e7d8a' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden">
        <Toolbar />
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans">
            <thead className="bg-white border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Item ↑</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">Items sold</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">Net sales</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">Cost of goods</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-right">Gross profit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {itemSalesData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-700">{row.item}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{row.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 text-right">{row.itemsSold}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 text-right">₹{row.netSales.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 text-right">₹{row.costOfGoods.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 text-right">₹{row.grossProfit.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination />
      </div>
    </div>
  );
};

export default SalesByItemView;
