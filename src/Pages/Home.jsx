import React, { useState } from 'react';
import { ShoppingCart, Heart, Eye, Star, TrendingUp, Sparkles, Tag } from 'lucide-react';
import { image1, productImages } from '../assets';

const Home = () => {
  const [activeTab, setActiveTab] = useState('Best Sellers');
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const tabs = [
    { name: 'Best Sellers', icon: TrendingUp },
    { name: 'Products', icon: Tag },
    { name: 'New Arrival', icon: Sparkles },
    { name: 'Special Offers', icon: Star }
  ];

  return (
    <div className='w-full bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
        {/* Hero Banner Section */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-8'>
          {/* Main Banner */}
          <div className='md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-xl shadow-lg bg-gray-300'>
            <img 
              src={image1} 
              alt='Main banner' 
              className='w-full h-full object-cover min-h-[300px] md:min-h-[400px] transition-transform duration-500 group-hover:scale-105'
            />
            <div className='absolute inset-0 bg-linear-to-r from-black/60 to-transparent flex items-center'>
              <div className='p-8 md:p-12 text-white space-y-4'>
                <h1 className='text-3xl md:text-5xl font-bold leading-tight'>
                  Summer Collection
                </h1>
                <p className='text-lg md:text-xl text-gray-200 max-w-md'>
                  Discover the latest trends with up to 50% off
                </p>
                <button className='px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 mt-4'>
                  Shop Now
                </button>
              </div>
            </div>
          </div>

          {/* Side Banners */}
          {[1, 2].map((i) => (
            <div key={i} className='relative group overflow-hidden rounded-xl shadow-lg bg-gray-200'>
              <img 
                src={image1} 
                alt={`Banner ${i}`} 
                className='w-full h-full object-cover min-h-[180px] transition-transform duration-500 group-hover:scale-105'
              />
              <div className='absolute inset-0 bg-linear-to-t from-black/70 to-transparent flex items-end'>
                <div className='p-6 text-white'>
                  <h3 className='text-xl font-bold mb-2'>
                    {i === 1 ? 'Electronics' : 'Fashion'}
                  </h3>
                  <p className='text-sm text-gray-200'>
                    {i === 1 ? 'Latest gadgets' : 'Trending styles'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className='bg-white rounded-xl shadow-md p-4 md:p-6 mb-8'>
          <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
            <h2 className='text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2'>
              <span className='w-1 h-8 bg-blue-500 rounded'></span>
              Exclusive Products
            </h2>
            <div className='flex flex-wrap gap-2'>
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      activeTab === tab.name
                        ? 'bg-blue-500 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Icon size={18} />
                    <span className='hidden sm:inline'>{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {productImages.map((product) => (
            <div
              key={product.id}
              className='bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2'
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className='relative overflow-hidden aspect-square bg-gray-100'>
                <img
                  src={product.src}
                  alt={product.alt}
                  className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                />

                {/* Quick Action Buttons */}
                <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}>
                  <button className='p-2 bg-white rounded-full shadow-lg hover:bg-blue-500 hover:text-white transition-all duration-200 group/btn'>
                    <Heart size={20} className='group-hover/btn:scale-110 transition-transform' />
                  </button>
                  <button className='p-2 bg-white rounded-full shadow-lg hover:bg-blue-500 hover:text-white transition-all duration-200 group/btn'>
                    <Eye size={20} className='group-hover/btn:scale-110 transition-transform' />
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
              <div className='p-4 space-y-2'>
                <h3 className='font-semibold text-gray-800 text-lg truncate group-hover:text-blue-600 transition-colors'>
                  {product.name || product.alt}
                </h3>
                
                {/* Rating */}
                {product.rating && (
                  <div className='flex items-center gap-1'>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className='text-sm text-gray-600 ml-1'>({product.rating})</span>
                  </div>
                )}

                {/* Price */}
                <div className='flex items-center justify-between'>
                  <span className='text-2xl font-bold text-blue-600'>
                    ${product.price || '99.99'}
                  </span>
                  {product.oldPrice && (
                    <span className='text-sm text-gray-400 line-through'>
                      ${product.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;