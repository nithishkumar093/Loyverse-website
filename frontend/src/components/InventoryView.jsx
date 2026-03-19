import React from 'react';
import { 
  ClipboardList, 
  Truck, 
  Settings2, 
  BarChart3, 
  Package, 
  History, 
  Scale, 
  FileText,
  Printer,
  ChevronRight
} from 'lucide-react';

const InventoryView = () => {
  const features = [
    {
      title: "Purchase orders",
      description: "Plan purchases, export records to suppliers, track stock receipts and manage vendor relationships",
      icon: <FileText size={40} className="text-[#03a9f4]" strokeWidth={1} />
    },
    {
      title: "Transfer orders",
      description: "Easily create transfer orders and move stock between your stores",
      icon: <Truck size={40} className="text-[#03a9f4]" strokeWidth={1} />
    },
    {
      title: "Stock adjustments",
      description: "Increase and decrease stock levels for received items, damages and loss",
      icon: <ClipboardList size={40} className="text-[#03a9f4]" strokeWidth={1} />
    },
    {
      title: "Inventory counts",
      description: "Perform full or partial stocktakes with a barcode scanner or manually",
      icon: <ClipboardList size={40} className="text-[#03a9f4]" strokeWidth={1} />
    },
    {
      title: "Production",
      description: "Track stock of items produced out of ingredients",
      icon: <Settings2 size={40} className="text-[#03a9f4]" strokeWidth={1} />
    },
    {
      title: "Inventory history",
      description: "Gain insights into the flow of your inventory by viewing adjustment log",
      icon: <History size={40} className="text-[#03a9f4]" strokeWidth={1} />
    },
    {
      title: "Inventory valuation report",
      description: "View report on the cost and potential profit of your inventory",
      icon: <BarChart3 size={40} className="text-[#03a9f4]" strokeWidth={1} />
    },
    {
      title: "Label printing",
      description: "Print barcode labels to effortlessly add items to sales, purchase orders or inventory counts",
      icon: <Printer size={40} className="text-[#03a9f4]" strokeWidth={1} />
    }
  ];

  return (
    <div className="flex flex-col max-w-5xl mx-auto py-8 px-4">
      {/* Promotion Header Card */}
      <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="p-12 flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-[#03a9f4] rounded-full flex items-center justify-center mb-6">
            <Package size={48} className="text-white" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-normal text-gray-800 mb-2">Advanced inventory</h2>
          <p className="text-gray-600 text-lg mb-8 italic font-light">Gain deeper insight into your inventory</p>
          <button className="bg-[#8bc34a] hover:bg-[#7cb342] text-white px-8 py-3 rounded text-sm font-medium uppercase tracking-wider transition-colors shadow-sm">
            Start 14 day free trial
          </button>
        </div>
        
        <div className="border-t border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {features.map((feature, idx) => (
              <div key={idx} className="flex space-x-6 items-start group">
                <div className="flex-shrink-0 pt-1">
                  {feature.icon}
                </div>
                <div className="flex flex-col">
                  <h3 className="text-gray-800 font-medium mb-1.5">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex justify-center">
        <button className="text-[#8bc34a] hover:underline font-medium text-lg">
          Learn more
        </button>
      </div>
    </div>
  );
};

export default InventoryView;
