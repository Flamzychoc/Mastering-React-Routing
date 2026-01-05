import React, { useState } from "react";
import { MAIN_PRODUCT, RELATED_PRODUCTS } from "../assets/productData";
import { ShoppingCart, Info, Star, ChevronRight } from "lucide-react"; // Optional: npm install lucide-react

const Product = () => {
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    { id: "description", label: "Description", icon: <Info size={16} /> },
    { id: "info", label: "Technical Specs", icon: <ShoppingCart size={16} /> },
    { id: "reviews", label: "Reviews", icon: <Star size={16} /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
        
        {/* Breadcrumb - Better Navigation */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-hidden whitespace-nowrap">
          <span className="hover:text-blue-600 cursor-pointer">Shop</span>
          <ChevronRight size={14} />
          <span className="hover:text-blue-600 cursor-pointer">Computers</span>
          <ChevronRight size={14} />
          <span className="text-gray-900 font-medium truncate">{MAIN_PRODUCT.name}</span>
        </nav>

        {/* Main Product Hero Section */}
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-white">
          <div className="flex flex-col lg:flex-row">
            
            {/* Left: Image Gallery Area */}
            <div className="lg:w-3/5 p-8 bg-linear-to-br from-white to-gray-100 flex items-center justify-center relative">
              <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                NEW RELEASE
              </div>
              <img 
                src={MAIN_PRODUCT.image} 
                alt={MAIN_PRODUCT.name} 
                className="max-h-[500px] w-auto object-contain hover:scale-105 transition-transform duration-500 ease-out drop-shadow-2xl" 
              />
            </div>

            {/* Right: Product Details Area */}
            <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center border-l border-gray-100">
              <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
                {MAIN_PRODUCT.name}
              </h1>

              {/* Price & Rating Placeholder */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-black text-blue-600">$1,299.00</span>
                <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
                  <Star size={14} className="fill-yellow-500 text-yellow-500" />
                  <span className="text-yellow-700 text-xs font-bold">4.8</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Key Specifications</p>
                <div className="grid grid-cols-1 gap-3">
                  {MAIN_PRODUCT.specs.slice(0, 5).map((spec, index) => (
                    <div key={index} className="flex items-center gap-3 text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <div className="h-2 w-2 bg-blue-500 rounded-full" />
                      <span className="text-sm font-medium">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="group relative w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-3 overflow-hidden">
                <span className="absolute inset-0 bg-white/10 group-hover:translate-x-full transition-transform duration-500 -translate-x-full skew-x-12" />
                <ShoppingCart size={20} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Tabs Section */}
        <div className="mt-16 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
          <div className="flex gap-4 sm:gap-12 border-b border-gray-100 mb-8 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-4 px-2 text-sm font-bold transition-all relative whitespace-nowrap ${
                  activeTab === tab.id ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {tab.icon}
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full shadow-[0_-2px_10px_rgba(37,99,235,0.4)]" />
                )}
              </button>
            ))}
          </div>

          <div className="prose prose-blue max-w-none animate-fadeIn">
            {activeTab === "description" && (
              <p className="text-gray-600 leading-relaxed text-lg italic border-l-4 border-blue-100 pl-6">
                "{MAIN_PRODUCT.description}"
              </p>
            )}
            {activeTab === "info" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {MAIN_PRODUCT.specs.map((s, i) => (
                   <div key={i} className="p-4 bg-gray-50 rounded-lg text-sm font-mono text-gray-600">
                     {s}
                   </div>
                 ))}
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="text-center py-12">
                <Star size={48} className="mx-auto text-gray-200 mb-4" />
                <p className="text-gray-400 font-medium">Be the first to review this powerhouse.</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black text-gray-900">Complete Your Setup</h3>
            <button className="text-blue-600 font-bold text-sm hover:underline">View All</button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {RELATED_PRODUCTS.map((item) => (
              <div key={item.id} className="group relative bg-white p-6 rounded-3xl border border-transparent hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500">
                <div className="aspect-square mb-6 overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-4/5 h-4/5 object-contain group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="space-y-2 text-center">
                  <p className="text-xs font-bold text-blue-500 uppercase tracking-tighter">Essential</p>
                  <p className="text-sm font-extrabold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {item.name}
                  </p>
                </div>
                {/* Quick Add Button on Hover */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                  <button className="w-full bg-gray-900 text-white text-xs font-bold py-2 rounded-xl">
                    Quick View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
