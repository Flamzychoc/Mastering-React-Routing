import React from 'react';
import { Facebook, Twitter, Youtube, Instagram, MapPin, Phone, Mail } from 'lucide-react';
// Note: This component uses react-router for navigation
// Import NavLink from 'react-router' or 'react-router-dom' in your project

const Footer = () => {
  return (
    <footer className='w-full bg-linear-to-br from-gray-900 via-black to-gray-900'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6'>
          {/* Company Info */}
          <div className='space-y-4'>
            <div className='flex items-center gap-2 mb-4'>
              <div className='w-10 h-10 bg-linear-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center'>
                <span className='text-white text-xl font-bold'>M</span>
              </div>
              <h3 className='font-bold text-2xl text-white'>
                Marketo
              </h3>
            </div>
            
            <div className='space-y-3 text-gray-300'>
              <p className='flex items-start gap-3 hover:text-blue-400 transition-colors group'>
                <MapPin size={20} className='shrink-0 mt-0.5 group-hover:text-blue-400' />
                <span className='text-sm leading-relaxed'>Ndokoti Douala, Cameroon</span>
              </p>
              <p className='flex items-center gap-3 hover:text-blue-400 transition-colors group cursor-pointer'>
                <Phone size={20} className='shrink-0 group-hover:text-blue-400' />
                <span className='text-sm'>+237 677 894 294</span>
              </p>
              <p className='flex items-center gap-3 hover:text-blue-400 transition-colors group cursor-pointer'>
                <Mail size={20} className='shrink-0 group-hover:text-blue-400' />
                <span className='text-sm'>example1@gmail.com</span>
              </p>
            </div>

            <div className='flex gap-3 pt-2'>
              <a href='#' className='w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group'>
                <Facebook size={20} className='text-gray-300 group-hover:text-white' />
              </a>
              <a href='#' className='w-10 h-10 bg-gray-800 hover:bg-blue-400 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group'>
                <Twitter size={20} className='text-gray-300 group-hover:text-white' />
              </a>
              <a href='#' className='w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group'>
                <Youtube size={20} className='text-gray-300 group-hover:text-white' />
              </a>
              <a href='#' className='w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group'>
                <Instagram size={20} className='text-gray-300 group-hover:text-white' />
              </a>
            </div>
          </div>

          {/* Information */}
          <div>
            <h4 className='font-bold text-white text-lg mb-4 relative inline-block'>
              Information
              <span className='absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500'></span>
            </h4>
            <ul className='space-y-2.5 text-gray-300'>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  About Us
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Latest Post
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Selling Tips
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Advertising
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* My Account */}
          <div>
            <h4 className='font-bold text-white text-lg mb-4 relative inline-block'>
              My Account
              <span className='absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500'></span>
            </h4>
            <ul className='space-y-2.5 text-gray-300'>
              <li>
                <a href='/user' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  My Account
                </a>
              </li>
              <li>
                <a href='/login' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Login/Register
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Cart
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Wishlist
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Order History
                </a>
              </li>
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h4 className='font-bold text-white text-lg mb-4 relative inline-block'>
              Help & Support
              <span className='absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500'></span>
            </h4>
            <ul className='space-y-2.5 text-gray-300'>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  How To Shop
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Payment
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Refund
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Delivery
                </a>
              </li>
              <li>
                <a href='#' className='text-sm hover:text-blue-400 hover:translate-x-1 inline-block transition-all duration-200'>
                  Privacy & Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='border-t border-gray-800 mt-12 pt-8'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm'>
            <p className='text-center md:text-left'>
              © 2026 Marketo. All rights reserved.
            </p>
            <div className='flex gap-6'>
              <a href='#' className='hover:text-blue-400 transition-colors'>Terms of Service</a>
              <a href='#' className='hover:text-blue-400 transition-colors'>Privacy Policy</a>
              <a href='#' className='hover:text-blue-400 transition-colors'>Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;