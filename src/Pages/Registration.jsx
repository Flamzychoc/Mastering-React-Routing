import React from "react";
import { NavLink } from "react-router";
import { User, Mail, Phone, Lock, CheckCircle, ArrowRight } from "lucide-react";

function Registration() {
  return (
    <div className='w-full min-h-screen bg-linear-to-br from-indigo-50 via-white to-blue-50 flex justify-center items-center p-4'>
        {/* Registration Card */}
        <div className="w-full max-w-[750px] bg-white rounded-[2.5rem] shadow-2xl shadow-blue-100/50 p-8 lg:p-4 border border-white relative overflow-hidden">
            
            {/* Design Element: Background Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-100/50 rounded-full blur-3xl"></div>

            {/* Header */}
            <div className="mb-4">
                <h1 className="text-3xl font-black text-gray-900 mb-2">Create Account</h1>
                <p className="text-gray-500 font-medium">Join us today! Please fill in your information.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                
                {/* Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">First Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input type="text" placeholder="John" className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all"/>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Last Name</label>
                        <input type="text" placeholder="Doe" className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all"/>
                    </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input type="email" placeholder="john@example.com" className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all"/>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Phone Number</label>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input type="number" placeholder="6XXXXXXXX" className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all no-spinner"/>
                        </div>
                    </div>
                </div>

                {/* Password Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input type="password" placeholder="••••••••" className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all"/>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Confirm Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 transition-all"/>
                    </div>
                </div>

                {/* Checkboxes */}
                <div className="py-2 space-y-3">
                    <label className="flex items-start gap-3 text-sm text-gray-600 cursor-pointer group">
                        <div className="mt-1 relative">
                            <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-gray-200 rounded-md checked:bg-blue-600 checked:border-blue-600 transition-all"/>
                            <CheckCircle className="absolute top-0 left-0 text-white scale-0 peer-checked:scale-100 transition-transform pointer-events-none" size={20} />
                        </div>
                        <span className="font-medium group-hover:text-gray-900 transition-colors">Subscribe to the newsletter / Suscrire à la newsletter.</span>
                    </label>

                    <label className="flex items-start gap-3 text-sm text-gray-600 cursor-pointer group">
                        <div className="mt-1 relative">
                            <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-gray-200 rounded-md checked:bg-blue-600 checked:border-blue-600 transition-all"/>
                            <CheckCircle className="absolute top-0 left-0 text-white scale-0 peer-checked:scale-100 transition-transform pointer-events-none" size={20} />
                        </div>
                        <span className="font-medium group-hover:text-gray-900 transition-colors">
                            I agree with the / J'ai lu et accepté les{' '}
                            <a href="#" className="text-blue-600 font-bold hover:underline underline-offset-4">Terms and Conditions.</a>
                        </span>
                    </label>
                </div>      

                {/* Submit Section */}
                <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                    <NavLink to={'/login'} className="w-full sm:w-auto">
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-2xl shadow-xl shadow-blue-100 transition-all active:scale-95 flex items-center justify-center gap-2">
                            Create Account
                            <ArrowRight size={20} />
                        </button>
                    </NavLink>
                    <p className="text-gray-500 text-sm font-medium">
                        Already have an account?{' '}
                        <NavLink to={'/login'} className="text-blue-600 font-bold hover:underline">Log In</NavLink>
                    </p>
                </div>          
            </form>
        </div>
    </div>
  );
} 
export default Registration;
