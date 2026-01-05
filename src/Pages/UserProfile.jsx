import React, { useState } from "react";
import { User, MapPin, CreditCard, Lock, Mail, Phone, Camera } from "lucide-react"; // npm install lucide-react

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("info");

  const tabs = [
    { id: "info", label: "Personal Info", icon: <User size={18} /> },
    { id: "address", label: "Addresses", icon: <MapPin size={18} /> },
    { id: "payment", label: "Payments", icon: <CreditCard size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 py-10 px-8">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100 flex flex-col md:flex-row">
        
        {/* Left Sidebar: Profile Identity */}
        <div className="w-full md:w-80 bg-linear-to-b from-gray-50 to-white p-8 border-r border-gray-100 flex flex-col items-center">
          <div className="relative group">
            <div className="w-40 h-40 rounded-3xl overflow-hidden ring-4 ring-white shadow-2xl transition-transform duration-500 group-hover:scale-105">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4139/4139951.png"
                alt="avatar"
                className="w-full h-full object-cover bg-yellow-100"
              />
            </div>
            <button className="absolute -bottom-2.5 -right-2.5 bg-blue-600 text-white p-3 rounded-2xl shadow-lg hover:bg-blue-700 transition-all active:scale-90">
              <Camera size={20} />
            </button>
          </div>
          
          <h2 className="mt-8 text-xl font-black text-gray-900">User Account</h2>
          <p className="text-gray-400 text-sm font-medium">Manage your settings</p>

          {/* Vertical Tabs for Desktop */}
          <nav className="mt-10 w-full space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                  activeTab === tab.id 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                  : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right Section: Content Area */}
        <div className="flex-1 p-5 lg:p-4">
          {activeTab === "info" && (
            <div className="animate-fadeIn">
              {/* Section Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                  Account Details
                </h3>
                <p className="text-gray-500 text-sm">Update your personal information below.</p>
              </div>

              {/* Information Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="text" placeholder="John Doe" className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="email" placeholder="john@example.com" className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all" />
                  </div>
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="text" placeholder="+237 6XX XXX XXX" className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all" />
                  </div>
                </div>
              </div>

              <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-12 py-4 rounded-2xl shadow-xl shadow-blue-100 transition-all active:scale-95 mb-12">
                Save Changes
              </button>

              <hr className="border-gray-100 mb-10" />

              {/* Password Section */}
              <div className="mb-8">
                <h3 className="text-xl font-black text-gray-900 flex items-center gap-2">
                  Security
                </h3>
                <p className="text-gray-500 text-sm">Update your password to stay secure.</p>
              </div>

              <div className="space-y-4 max-w-lg">
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="password" placeholder="Current Password" className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="password" placeholder="New Password" className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all" />
                  <input type="password" placeholder="Confirm" className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all" />
                </div>
                <button className="text-blue-600 font-bold text-sm hover:underline ml-1">
                  Change Password
                </button>
              </div>
            </div>
          )}

          {activeTab === "address" && (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-fadeIn">
               <div className="bg-blue-50 p-6 rounded-full text-blue-600 mb-4">
                  <MapPin size={40} />
               </div>
               <p className="text-gray-400 font-medium">No saved addresses found.</p>
               <button className="mt-4 text-blue-600 font-bold">+ Add New Address</button>
            </div>
          )}

          {activeTab === "payment" && (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-fadeIn">
               <div className="bg-gray-50 p-6 rounded-full text-gray-400 mb-4">
                  <CreditCard size={40} />
               </div>
               <p className="text-gray-400 font-medium">Secure your payments by adding a card.</p>
               <button className="mt-4 text-gray-900 font-bold border-2 border-gray-900 px-6 py-2 rounded-xl">Add Method</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
