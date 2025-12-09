import React, { useState } from "react";
import hp_computer from '../assets/hp_computer.webp'
import play5 from '../assets/play5.jfif'
import Xbox_controller from '../assets/Xbox_controller.jfif'
import Camera from '../assets/Camera.jfif'

 const Product = () => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="max-w-6xl mx-auto p-6 font-sans">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/2 p-2">
         <img
              src={hp_computer}
              className="w-fit"
            />
        </div>

        <div className="w-full md:w-1/2">
          <h2 className="text-2xl font-bold mb-2">
            HP Pavilion All-in-One 27-ca2000, 27”
          </h2>

          <ul className="text-gray-700 mb-4 space-y-1 text-sm">
            <li>• Windows 11 Home</li>
            <li>• Intel® Core™ i5-13400T (upto 4.2GHz, 10 cores)</li>
            <li>• NVIDIA GeForce GTX 1650 (4GB)</li>
            <li>• 16GB DDR4 RAM</li>
            <li>• 512GB SSD</li>
            <li>• 27" FHD 1920×1080</li>
            <li>• NTSC Non-touch screen</li>
          </ul>

          <button className="bg-blue-600 text-white px-6 py-3 mt-4 rounded-md text-lg flex items-center gap-2">
            🛒 Ajouter Au Panier
          </button>
        </div>
      </div>

      <div className="mt-10">

        <div className="flex gap-8 text-gray-700 font-medium cursor-pointer">
          <span
            className={`pb-1 ${
              activeTab === "description"
                ? "border-b-2 border-blue-500 text-black"
                : ""
            }`}
            onClick={() => setActiveTab("description")}
          >
            Description
          </span>

          <span
            className={`pb-1 ${
              activeTab === "info"
                ? "border-b-2 border-blue-500 text-black"
                : ""
            }`}
            onClick={() => setActiveTab("info")}
          >
            Informations
          </span>

          <span
            className={`pb-1 ${
              activeTab === "reviews"
                ? "border-b-2 border-blue-500 text-black"
                : ""
            }`}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews
          </span>
        </div>

        <hr className="mt-2 mb-6" />

        {activeTab === "description" && (
          <p className="text-gray-600 leading-7">
            HP Pavilion All-in-One 27-ca2000, 27"
            Windows 11 Home
            Intel® Core™ i3-13100T (up to 4.2 GHz with Intel® Turbo Boost Technology, 12 MB L3 cache, 4 cores, 8             threads)
            NVIDIA® GeForce® GTX 1650 (4 GB GDDR5 dedicated)
            8 GB DDR4-3200 MHz RAM (2 x 4 GB)
            68.6 cm (27") diagonal, FHD (1920 x 1080), IPS, three-sided micro-edge, anti-glare, 250 nits, 72% NTSC             Non-touch screen
            Ajouter Au Panier
            Description
            Informations
            Reviews
            The HP Pavilion All-in-One is simply all you need. A desktop designed to keep you productive for             streaming or gaming with a flicker-free[1]display and killer audio experience. The low blue light 
            filter keeps your eyes happier for longer and the pop-up privacy camera is great for video calls[2]. Feel             good about your choice with a sustainable design[3].

            filter keeps your eyes happier for longer and the pop-up privacy camera is great for video calls[2]. Feel             good about your choice with a sustainable design[3].
            Related Products
          </p>
        )}

        {activeTab === "info" && (
          <p className="text-gray-600 leading-7">Technical information coming here…</p>
        )}

        {activeTab === "reviews" && (
          <p className="text-gray-600 leading-7">⭐ No reviews yet…</p>
        )}
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-semibold mb-4">Related Products</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <img
              src={play5}
              className="w-full h-40 object-cover rounded"
            />
            <p className="mt-2 text-sm">PlayStation 5</p>
          </div>

          <div className="text-center">
            <img
              src="https://m.media-amazon.com/images/I/81bc8mA3nKL._AC_SX450_.jpg"
              className="w-full h-40 object-cover rounded"
            />
            <p className="mt-2 text-sm">HP Pavilion Laptop</p>
          </div>

          <div className="text-center">
            <img
              src={Xbox_controller}
              className="w-full h-40 object-cover rounded"
            />
            <p className="mt-2 text-sm">Xbox Controller</p>
          </div>

          <div className="text-center">
            <img
              src={Camera}
              className="w-full h-40 object-cover rounded"
            />
            <p className="mt-2 text-sm">Canon DSLR Camera</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Product;