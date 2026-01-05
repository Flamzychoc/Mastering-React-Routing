import React, { useState } from "react";
import { CATEGORIES, COLORS, BRANDS, RATINGS, PRODUCTS } from "../assets/shopData";
import { ShoppingCart, Heart, Eye, Filter, X, Star } from 'lucide-react';

const Shop = () => {
  const [price, setPrice] = useState(180);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Page Header */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <span className="w-1 h-8 bg-blue-500 rounded"></span>
                Shop
              </h1>
              <p className="text-gray-600 mt-2">Showing {PRODUCTS.length} products</p>
            </div>
            
            {/* Mobile Filter Toggle */}
            <button 
              className="lg:hidden px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2 hover:bg-blue-600 transition-colors"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            >
              <Filter size={20} />
              Filters
            </button>
          </div>
        </div>

        <div className="flex gap-6">
          
          {/* SIDEBAR SECTION */}
          <aside className={`
            lg:block lg:w-72 bg-white rounded-xl shadow-md p-6 h-fit sticky top-6
            ${mobileFilterOpen ? 'fixed inset-0 z-50 overflow-y-auto' : 'hidden'}
          `}>
            
            {/* Mobile Filter Header */}
            <div className="lg:hidden flex items-center justify-between mb-6 pb-4 border-b">
              <h2 className="text-xl font-bold">Filters</h2>
              <button 
                onClick={() => setMobileFilterOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-blue-500 rounded"></span>
                Categories
              </h3>
              <div className="space-y-2">
                {CATEGORIES.map((item) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="category" 
                      className="w-4 h-4 text-blue-500 focus:ring-2 focus:ring-blue-300 cursor-pointer" 
                    />
                    <span className="text-gray-700 group-hover:text-blue-600 transition-colors">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <hr className="my-6 border-gray-200" />

            {/* Price */}
            <div className="mb-6">
              <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-blue-500 rounded"></span>
                Price Range
              </h3>
              <input 
                type="range" 
                min="0" 
                max="300" 
                value={price} 
                onChange={(e) => setPrice(e.target.value)} 
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500" 
              />
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm font-medium text-gray-600">$15</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg font-semibold text-sm">
                  ${price}
                </span>
              </div>
            </div>

            <hr className="my-6 border-gray-200" />

            {/* Colors */}
            <div className="mb-6">
              <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-blue-500 rounded"></span>
                Colors
              </h3>
              <div className="space-y-2">
                {COLORS.map((color) => (
                  <label key={color} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="color" 
                      className="w-4 h-4 text-blue-500 focus:ring-2 focus:ring-blue-300 cursor-pointer" 
                    />
                    <span className="text-gray-700 group-hover:text-blue-600 transition-colors">{color}</span>
                  </label>
                ))}
              </div>
            </div>

            <hr className="my-6 border-gray-200" />

            {/* Brands */}
            <div className="mb-6">
              <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-blue-500 rounded"></span>
                Brands
              </h3>
              <div className="space-y-2">
                {BRANDS.map((brand) => (
                  <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="brand" 
                      className="w-4 h-4 text-blue-500 focus:ring-2 focus:ring-blue-300 cursor-pointer" 
                    />
                    <span className="text-gray-700 group-hover:text-blue-600 transition-colors">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <hr className="my-6 border-gray-200" />

            {/* Ratings */}
            <div className="mb-6">
              <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-blue-500 rounded"></span>
                Rating
              </h3>
              <div className="space-y-2">
                {RATINGS.map((stars) => (
                  <label key={stars} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="rating" 
                      className="w-4 h-4 text-blue-500 focus:ring-2 focus:ring-blue-300 cursor-pointer" 
                    />
                    <div className="flex items-center gap-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={16} 
                            className={i < stars ? 'fill-yellow-400' : 'fill-gray-300 text-gray-300'}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 group-hover:text-blue-600 transition-colors">& up</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Mobile Apply Button */}
            <button 
              className="lg:hidden w-full py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors mt-6"
              onClick={() => setMobileFilterOpen(false)}
            >
              Apply Filters
            </button>
          </aside>

          {/* PRODUCTS GRID */}
          <main className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTS.map((product) => (
                <div 
                  key={product.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  {/* Product Image */}
                  <div className="relative h-64 flex items-center justify-center overflow-hidden bg-gray-50 p-4">
                    <img 
                      src={product.img} 
                      alt={product.name} 
                      className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-110" 
                    />
                    
                    {/* Quick Action Buttons */}
                    <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
                      hoveredProduct === product.id ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                    }`}>
                      <button className="p-2 bg-white rounded-full shadow-lg hover:bg-blue-500 hover:text-white transition-all duration-200 group/btn">
                        <Heart size={20} className="group-hover/btn:scale-110 transition-transform" />
                      </button>
                      <button className="p-2 bg-white rounded-full shadow-lg hover:bg-blue-500 hover:text-white transition-all duration-200 group/btn">
                        <Eye size={20} className="group-hover/btn:scale-110 transition-transform" />
                      </button>
                    </div>

                    {/* Add to Cart Overlay */}
                    <div className={`absolute bottom-0 left-0 right-0 bg-blue-500 text-white py-3 transition-all duration-300 ${
                      hoveredProduct === product.id ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                    }`}>
                      <button className='w-full flex items-center justify-center gap-2 font-semibold hover:bg-blue-600 transition-colors'>
                        <ShoppingCart size={20} />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4 space-y-2">
                    <h4 className="text-gray-700 font-medium group-hover:text-blue-600 transition-colors line-clamp-2">
                      {product.name}
                    </h4>
                    
                    {/* Rating */}
                    {product.rating && (
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={`${
                              i < Math.floor(product.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-xs text-gray-600 ml-1">({product.rating})</span>
                      </div>
                    )}

                    {/* Price */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                      {product.oldPrice && (
                        <span className="text-sm text-gray-400 line-through">${product.oldPrice}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}

export default Shop;