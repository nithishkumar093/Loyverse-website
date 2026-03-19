import React from 'react';

const SalesByPaymentTypeView = () => {
  const mockData = [
    { 
      type: 'Cash', 
      transactions: 3, 
      paymentAmount: '₹100.00', 
      refundTransactions: 0, 
      refundAmount: '₹0.00',
      netAmount: '₹100.00'
    }
  ];

  const total = {
    transactions: 3,
    paymentAmount: '₹100.00',
    refundTransactions: 0,
    refundAmount: '₹0.00',
    netAmount: '₹100.00'
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="bg-white border border-gray-200 rounded-sm shadow-sm overflow-hidden flex flex-col">
        {/* Table Toolbar */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <button className="text-[13px] font-bold text-gray-700 hover:text-gray-900 transition-colors py-2 flex items-center gap-2 tracking-wide uppercase">
            EXPORT
          </button>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider">Payment type</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider text-right">Payment transactions</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider text-right">Payment amount</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider text-right">Refund transactions</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider text-right">Refund amount</th>
                <th className="py-4 px-6 text-[12px] font-medium text-gray-500 uppercase tracking-wider text-right pr-12">Net amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="py-5 px-6 text-[14px] text-gray-800 font-medium">{row.type}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right">{row.transactions}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right">{row.paymentAmount}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right">{row.refundTransactions}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right">{row.refundAmount}</td>
                  <td className="py-5 px-6 text-[14px] text-gray-800 text-right font-medium pr-12">{row.netAmount}</td>
                </tr>
              ))}
            </tbody>
            {/* Total Row */}
            <tfoot className="border-t-2 border-gray-100">
              <tr className="bg-white">
                <td className="py-5 px-6 text-[14px] text-gray-900 font-bold">Total</td>
                <td className="py-5 px-6 text-[14px] text-gray-900 font-bold text-right">{total.transactions}</td>
                <td className="py-5 px-6 text-[14px] text-gray-900 font-bold text-right">{total.paymentAmount}</td>
                <td className="py-5 px-6 text-[14px] text-gray-900 font-bold text-right">{total.refundTransactions}</td>
                <td className="py-5 px-6 text-[14px] text-gray-900 font-bold text-right">{total.refundAmount}</td>
                <td className="py-5 px-6 text-[14px] text-gray-900 font-bold text-right pr-12">{total.netAmount}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SalesByPaymentTypeView;
