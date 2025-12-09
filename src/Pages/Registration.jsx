import React from "react";
import { NavLink } from "react-router";
function Registration() {
  return (
    <div className='w-full h-screen bg-amber-150 flex justify-center items-center'>
        <div className="w-[700px] border border-black p-10">
            <form className="space-y-2">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" className="border p-2 w-full"/>
                    <input type="text" placeholder="Last Name" className="border p-2 w-full"/>
                </div>
                <input type="email" placeholder="Email Address" className="p-2 border w-full"/>
                <input type="number" placeholder="Phone Number" className="p-2 border w-full"/>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="password" placeholder="Password" className="p-2 border w-full"/>
                    <input type="password" placeholder="Confirm Password" className="p-2 border w-full"/>
                </div>
                <div className="space-y-3 ">
                    <label className="flex items-center gap-3 text-sm">
                        <input type="checkbox"/>
                        Subscribe to the newsletter / Suscrire à la newsletter.
                    </label>

                    <label className="flex items-center gap-3 text-sm">
                        <input type="checkbox"/>
                        I agree with the / J'ai lue et accepter les
                        <a href="#" className="text-blue-500 underline">terms and conditions / terms et conditions.</a>
                    </label>
                </div>      
                <NavLink to={'/login'}><button type="submit" className="text-white text-xl bg-blue-500 flex justify-items-center p-2 px-15">Submit</button></NavLink>          
            </form>
        </div>
    </div>
  );
} 
export default Registration