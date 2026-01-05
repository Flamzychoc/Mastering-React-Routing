import React, { useState } from "react";
import { NavLink } from "react-router";
import { Heart, ShoppingCart, Search, Menu, X } from "lucide-react";
// Note: This component uses react-router for navigation
// Import NavLink from 'react-router' or 'react-router-dom' in your project

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-md transition-all duration-200 hover:bg-blue-50 hover:text-blue-600 ${
      isActive ? "text-blue-600 font-semibold" : "text-gray-700"
    }`;

  return (
    <div className="w-full bg-white shadow-sm">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4 gap-4">
          {/* Logo */}
          <NavLink
            to="/home"
            className="flex items-center gap-2 shrink-0 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-linear-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">M</span>
            </div>
            <h3 className="font-bold text-xl md:text-2xl text-gray-800">
              Marketo
            </h3>
          </NavLink>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div
              className={`flex items-center w-full bg-gray-50 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                searchFocused
                  ? "border-blue-500 shadow-md"
                  : "border-transparent"
              }`}
            >
              <select className="px-4 py-2.5 bg-transparent text-gray-600 focus:outline-none border-r border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
                <option value="">Categories</option>
                <option value={1}>Electronics</option>
                <option value={2}>Fashion</option>
                <option value={3}>Home & Garden</option>
                <option value={4}>Sports</option>
              </select>

              <input
                type="text"
                placeholder="Search for products..."
                className="flex-1 px-4 py-2.5 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />

              <button className="px-4 py-2.5 bg-blue-500 hover:bg-blue-600 transition-colors">
                <Search className="text-white" size={24} />
              </button>
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 md:gap-4">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors relative group">
              <Heart
                size={28}
                className="text-gray-700 group-hover:text-blue-600 transition-colors"
              />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors relative group">
              <ShoppingCart
                size={28}
                className="text-gray-700 group-hover:text-blue-600 transition-colors"
              />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X size={28} className="text-gray-700" />
              ) : (
                <Menu size={28} className="text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4">
          <div className="flex items-center w-full bg-gray-50 rounded-lg overflow-hidden border-2 border-transparent focus-within:border-blue-500">
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 px-4 py-2.5 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
            />
            <button className="px-4 py-2.5 bg-blue-500 hover:bg-blue-600 transition-colors">
              <Search className="text-white" size={22} />
            </button>
          </div>
        </div>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center justify-between border-t border-gray-100 py-3">
          <div className="flex items-center">
            <select
              className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all"
              defaultValue={0}
            >
              <option disabled value={0}>
                Browse Categories
              </option>
              <option value="1">Electronics</option>
              <option value="2">Fashion & Apparel</option>
              <option value="3">Home & Garden</option>
              <option value="4">Sports & Outdoors</option>
            </select>
          </div>

          <nav>
            <ul className="flex items-center gap-2">
              <li>
                <NavLink to="/home" className={navLinkClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/shop" className={navLinkClass}>
                  Shop
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={navLinkClass}>
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink to="/promotions" className={navLinkClass}>
                  Promotions
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-2">
            <select
              className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg cursor-pointer focus:outline-none mb-3"
              defaultValue={0}
            >
              <option disabled value={0}>
                Browse Categories
              </option>
              <option value="1">Electronics</option>
              <option value="2">Fashion & Apparel</option>
              <option value="3">Home & Garden</option>
              <option value="4">Sports & Outdoors</option>
            </select>

            <NavLink
              to="/home"
              className="block px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-600 transition-colors"
            >
              Home
            </NavLink>
            <NavLink
              to="/shop"
              className="block px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-600 transition-colors"
            >
              Shop
            </NavLink>
            <NavLink
              to="/contact"
              className="block px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-600 transition-colors"
            >
              Contact
            </NavLink>
            <NavLink
              to="/promotions"
              className="block px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-blue-600 transition-colors"
            >
              Promotions
            </NavLink>
          </div>
        )}
      </div>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="text-sm">
            <ol className="flex items-center gap-2 text-gray-600">
              <li>
                <NavLink
                  to="/"
                  className="hover:text-blue-600 transition-colors"
                >
                  Home
                </NavLink>
              </li>
              <li className="text-gray-400">/</li>
              <li>
                <NavLink
                  to="/product"
                  className="hover:text-blue-600 transition-colors"
                >
                  Product
                </NavLink>
              </li>
              <li className="text-gray-400">/</li>
              <li className="text-blue-600 font-medium">Product Name</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
