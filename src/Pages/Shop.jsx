import React, { useState } from "react";
import play5 from '../assets/play5.jfif'
import Xbox_controller from '../assets/Xbox_controller.jfif'
import Camera from '../assets/Camera.jfif'
import headset from '../assets/headset.jfif'
import smart_watch from '../assets/smart_watch.jpg'
const Shop = () => {
  const [price, setPrice] = useState(180);

  return (
    <div className="max-w-7xl mx-auto p-6 font-sans">

      <div className="flex gap-10">
        <aside className="w-64 max-md:w-32 md:block">
          <div>
            <h3 className="font-semibold mb-2">Filter Categories</h3>

            <div className="flex flex-col gap-1 text-sm text-gray-700">
              {[
                "Computer",
                "Camera",
                "Health & Beauty",
                "Electronic Devices",
                "Men's Fashion",
                "Babies & Toys",
                "TV & Smart Box",
                "Printer",
                "Washing",
                "Watches",
              ].map((item) => (
                <label key={item} className="flex gap-2">
                  <input type="radio" name="category" />
                  {item}
                </label>
              ))}

              <button className="text-blue-600 text-sm mt-2">Show More</button>
            </div>
          </div>

          <hr className="my-6" />
          <div>
            <h3 className="font-semibold mb-2">Filter by price</h3>

            <input
              type="range"
              min="0"
              max="300"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full"
            />

            <p className="text-gray-600 text-sm mt-1">Price: $15 - ${price}</p>
          </div>

          <hr className="my-6" />
          <div>
            <h3 className="font-semibold mb-2">Filter by Color</h3>

            {["Black", "Grey", "Silver", "Orange"].map((color) => (
              <label key={color} className="flex gap-2 text-sm text-gray-700">
                <input type="radio" name="color" /> {color}
              </label>
            ))}
          </div>

          <hr className="my-6" />
          <div>
            <h3 className="font-semibold mb-2">Filter by Brand A</h3>

            {["Adidas", "Nike", "Puma", "Reebok", "Sony", "Fujifilm"].map(
              (brand) => (
                <label key={brand} className="flex gap-2 text-sm text-gray-700">
                  <input type="radio" name="brand" /> {brand}
                </label>
              )
            )}
          </div>

          <hr className="my-6" />
          <div>
            <h3 className="font-semibold mb-2">Filter by Rating</h3>

            {[5, 4, 3, 2, 1].map((stars) => (
              <label key={stars} className="flex items-center gap-2 text-sm">
                <input type="radio" name="rating" />

                <div className="flex text-yellow-500">
                  {Array.from({ length: stars }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>

                <span className="text-gray-500">& up</span>
              </label>
            ))}
          </div>

        </aside>
        <div className="flex-1">

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                name: "Playstation 5",
                price: 500,
                img: play5,
              },
              {
                name: "Windows Laptop",
                price: 450,
                img: "https://m.media-amazon.com/images/I/81bc8mA3nKL._AC_SX450_.jpg",
              },
              {
                name: "Playstation Controller",
                price: 55,
                img: Xbox_controller,
              },
              {
                name: "Smart Watch",
                price: 120,
                img: smart_watch,
              },
              {
                name: "Sony Headphone",
                price: 80,
                img: headset,
              },
              {
                name: "Canon Camera",
                price: 350,
                img: Camera,
              },
            ].map((product, index) => (
              <div
                key={index}
                className="border p-4 rounded shadow-sm bg-white cursor-pointer hover:shadow-lg transition"
              >
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-fit h-40 max-sm:h-10 rounded"
                />
                <p className="mt-2 text-sm text-gray-700">{product.name}</p>
                <p className="mt-1 font-bold">${product.price}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Shop;
