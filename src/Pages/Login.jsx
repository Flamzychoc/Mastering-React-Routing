import React from 'react';
import { NavLink } from 'react-router';
import { Mail, Lock, ArrowRight } from 'lucide-react'; // Optional: npm install lucide-react

const Login = () => {
  return (
    <div className='w-full min-h-screen flex justify-center items-center bg-linear-to-br from-blue-50 to-indigo-100 p-4'>
        {/* Login Card */}
        <div className='w-full max-w-[450px] bg-white rounded-3xl shadow-2xl shadow-blue-200/50 p-8 lg:p-12 border border-white'>
            
            {/* Header Section */}
            <div className='text-center mb-10'>
                <h1 className='text-3xl font-black text-gray-900 mb-2'>Welcome Back</h1>
                <p className='text-gray-500 font-medium'>Please enter your details to sign in</p>
            </div>

            <form className='space-y-6' onSubmit={(e) => e.preventDefault()}>
                
                {/* Email Input Group */}
                <div className='space-y-2'>
                    <label className='text-xs font-bold text-gray-400 uppercase tracking-widest ml-1'>Email Address</label>
                    <div className='relative group'>
                        <div className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors'>
                            <Mail size={20} />
                        </div>
                        <input 
                            type='email' 
                            placeholder='name@company.com' 
                            className='w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all'
                        />
                    </div>
                </div>

                {/* Password Input Group */}
                <div className='space-y-2'>
                    <div className='flex justify-between items-center px-1'>
                        <label className='text-xs font-bold text-gray-400 uppercase tracking-widest'>Password</label>
                        <span className='text-xs text-blue-600 font-bold hover:underline cursor-pointer'>Forgot?</span>
                    </div>
                    <div className='relative group'>
                        <div className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors'>
                            <Lock size={20} />
                        </div>
                        <input 
                            type='password' 
                            placeholder='••••••••' 
                            className='w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all'
                        />
                    </div>
                </div>

                {/* Login Button - Using NavLink around the button or logic inside */}
                <div className='pt-2'>
                    <NavLink to={'/home'} className='block'>
                        <button 
                            type='submit' 
                            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-2 group'
                        >
                            Sign In
                            <ArrowRight size={20} className='group-hover:translate-x-1 transition-transform' />
                        </button>
                    </NavLink>
                </div>

                {/* Footer Section */}
                <div className='text-center pt-4'>
                    <p className='text-gray-500 text-sm font-medium'>
                        Vous n'avez pas de compte?{' '}
                        <NavLink to={'/register'}>
                            <span className='text-blue-600 font-bold hover:underline underline-offset-4'>
                                Créer un compte
                            </span>
                        </NavLink>
                    </p>
                </div>
            </form>
        </div>
    </div>
  );
};

export default Login;
