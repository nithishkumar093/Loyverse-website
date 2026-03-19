import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '13 Feb', value: 0 },
  { name: '14 Feb', value: 0 },
  { name: '15 Feb', value: 0 },
  { name: '16 Feb', value: 0 },
  { name: '17 Feb', value: 0 },
  { name: '18 Feb', value: 0 },
  { name: '19 Feb', value: 0 },
  { name: '20 Feb', value: 0 },
  { name: '21 Feb', value: 0 },
  { name: '22 Feb', value: 0 },
  { name: '23 Feb', value: 0 },
  { name: '24 Feb', value: 0 },
  { name: '25 Feb', value: 0 },
  { name: '26 Feb', value: 0 },
  { name: '27 Feb', value: 0 },
  { name: '28 Feb', value: 0 },
  { name: '01 Mar', value: 0 },
  { name: '02 Mar', value: 0 },
  { name: '03 Mar', value: 0 },
  { name: '04 Mar', value: 0 },
  { name: '05 Mar', value: 0 },
  { name: '06 Mar', value: 0 },
  { name: '07 Mar', value: 60 },
  { name: '08 Mar', value: 40 },
  { name: '09 Mar', value: 0 },
  { name: '10 Mar', value: 0 },
  { name: '11 Mar', value: 0 },
  { name: '12 Mar', value: 0 },
  { name: '13 Mar', value: 0 },
  { name: '14 Mar', value: 0 },
];

const SalesChart = () => {
  return (
    <div className="bg-white p-6 pt-12">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-gray-700 text-sm font-medium">Gross sales</h3>
        <div className="flex space-x-12">
            <div className="flex items-center space-x-2">
                <span className="text-gray-500 text-xs">Area</span>
                <div className="text-xs text-gray-700 border-b border-gray-400 cursor-pointer pb-0.5">▼</div>
            </div>
            <div className="flex items-center space-x-2">
                <span className="text-gray-500 text-xs">Days</span>
                <div className="text-xs text-gray-700 border-b border-gray-400 cursor-pointer pb-0.5">▼</div>
            </div>
        </div>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#666' }}
              interval={1}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#666' }}
              tickFormatter={(value) => `₹${value}.00`}
            />
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                labelStyle={{ fontWeight: 'bold' }}
            />
            <Line 
              type="linear" 
              dataKey="value" 
              stroke="#7cb641" 
              strokeWidth={2} 
              dot={{ r: 4, fill: '#7cb641', strokeWidth: 0 }}
              activeDot={{ r: 6, fill: '#7cb641' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
