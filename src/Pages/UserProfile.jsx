import React, { useState } from "react";

 const UserProfile= () => {
  const [activeTab, setActiveTab] = useState("info");

  return (
    <div className="flex max-w-6xl mx-auto p-6 font-sans">
      <div className="w-1/3 flex justify-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4139/4139951.png"
          alt="avatar"
          className="w-64 h-64 rounded-xl bg-yellow-100 object-cover"
        />
      </div>
      <div className="w-2/3 pl-6">
        <div className="flex gap-8 text-gray-600 font-medium mb-2 cursor-pointer">
          <span
            className={`pb-1 ${activeTab === "info" ? "border-b-2 border-blue-600 text-black" : ""}`}
            onClick={() => setActiveTab("info")}
          >
            Information
          </span>

          <span
            className={`pb-1 ${activeTab === "address" ? "border-b-2 border-blue-600 text-black" : ""}`}
            onClick={() => setActiveTab("address")}
          >
            Addresses
          </span>

          <span
            className={`pb-1 ${activeTab === "payment" ? "border-b-2 border-blue-600 text-black" : ""}`}
            onClick={() => setActiveTab("payment")}
          >
            Payment methods
          </span>
        </div>

        <hr className="mb-6" />
        {activeTab === "info" && (
          <>
            
            <div className="flex gap-4 mb-4">
              <input
                type="text"
                placeholder="Name"
                className="w-1/2 p-3 border text-sm"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-1/2 p-3 border text-sm"
              />
            </div>

            
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full p-3 border text-sm mb-4"
            />

            
            <button className="bg-blue-600 text-white py-2 px-24 mb-6">
              Update
            </button>

           
            <input
              type="password"
              placeholder="Old password"
              className="w-full p-3 border text-sm mb-4"
            />

            <div className="flex gap-4 mb-4">
              <input
                type="password"
                placeholder="New Password"
                className="w-1/2 p-3 border text-sm"
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-1/2 p-3 border text-sm"
              />
            </div>

            <button className="bg-blue-600 text-white py-2 px-15">
              Change Password
            </button>
          </>
        )}

        
        {activeTab === "address" && (
          <p className="text-gray-500 p-4"></p>
        )}

        
        {activeTab === "payment" && (
          <p className="text-gray-500 p-4"></p>
        )}
      </div>
    </div>
  );
}
export default UserProfile;