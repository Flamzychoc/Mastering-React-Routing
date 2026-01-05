import React from 'react';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router';
// Note: This component uses react-router for navigation
// Import useNavigate from 'react-router' or 'react-router-dom' in your project

const NotFound = () => {
  // const navigate = useNavigate();
  const Navigate = useNavigate();
  
 /* const handleGoHome = () => {
    // navigate("/home");
    window.location.href = "/home";
  }; */

  const handleGoBack = () => {
     Navigate(-1);
  }; 

 

  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-gray-50 px-4 py-12'>
      <div className='max-w-2xl w-full text-center space-y-8'>
        {/* 404 Number */}
        <div className='relative'>
          <h1 className='text-[150px] md:text-[200px] font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-blue-600 leading-none select-none'>
            404
          </h1>
          <div className='absolute inset-0 flex items-center justify-center'>
            <div className='w-32 h-32 md:w-40 md:h-40 bg-blue-100 rounded-full opacity-50 blur-3xl'></div>
          </div>
        </div>

        {/* Message */}
        <div className='space-y-4 -mt-8'>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-800'>
            Oops! Page Not Found
          </h2>
          <p className='text-gray-600 text-lg max-w-md mx-auto'>
            The page you're looking for seems to have wandered off. Let's get you back on track!
          </p>
        </div>

        {/* Illustration */}
        <div className='flex justify-center py-6'>
          <div className='relative'>
            <div className='w-48 h-48 bg-linear-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center'>
              <Search size={80} className='text-blue-500 opacity-30' strokeWidth={1.5} />
            </div>
            <div className='absolute -top-2 -right-2 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce'>
              <span className='text-4xl'>🔍</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className='flex flex-col sm:flex-row gap-4 justify-center items-center pt-4'>
          <button
            onClick={() => Navigate('/home')}
            className='group flex items-center gap-2 px-8 py-3.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200'
          >
            <Home size={20} className='group-hover:scale-110 transition-transform' />
            Go To Homepage
          </button>
          
          <button
            onClick={handleGoBack}
            className='group flex items-center gap-2 px-8 py-3.5 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-lg border-2 border-gray-300 hover:border-blue-500 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200'
          >
            <ArrowLeft size={20} className='group-hover:-translate-x-1 transition-transform' />
            Go Back
          </button>
        </div>

        {/* Quick Links */}
        <div className='pt-8 border-t border-gray-200 mt-8'>
          <p className='text-gray-600 text-sm mb-4'>Or try these popular pages:</p>
          <div className='flex flex-wrap justify-center gap-3'>
            <a href='/shop' className='px-4 py-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors'>
              Shop
            </a>
            <a href='/promotions' className='px-4 py-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors'>
              Promotions
            </a>
            <a href='/contact' className='px-4 py-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors'>
              Contact Us
            </a>
            <a href='/login' className='px-4 py-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors'>
              My Account
            </a>
          </div>
        </div>

        {/* Error Code */}
        <p className='text-gray-400 text-xs mt-8'>
          Error Code: 404 | Page Not Found
        </p>
      </div>
    </div>
  );
};

export default NotFound;