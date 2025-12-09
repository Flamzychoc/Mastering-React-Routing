import React from 'react'
import light from '../assets/light-bulb.jpg'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { BsTelephonePlus } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";
import { NavLink } from 'react-router';

const Footer = () => {
  return (
    <div className='w-full grid grid-cols-4 py-6 bg-black gap-3 text-white px-2'>
      <div className='space-y-2'>
        <h3 className='font-bold text-xl flex items-center my-2'>
            <img src={light} alt='' width={20} className='mx-2'/>
            Marketo
        </h3>
        <p><IoLocationOutline className='inline mx-2'/>Ndokoti Douala, Cameroon</p>
        <p><BsTelephonePlus className='inline mx-2'/>+237 677894294</p>
        <p><MdOutlineEmail className='inline mx-2'/>example1@gamil.com</p>
        <div className='flex gap-4'>
            <FaFacebook className='mx-2 bg-gray-800 rounded-full p-1' size={30}/>
            <FaTwitter className='mx-2 bg-gray-800 rounded-full p-1' size={30}/>
            <FaYoutube className='mx-2 bg-gray-800 rounded-full p-1' size={30}/>
            <FaInstagram className='mx-2 bg-gray-800 rounded-full p-1' size={30}/>
        </div>
      </div>
      <div className='font-extralight'>
        <h4 className='font-bold underline underline-offset-10 my-2 decoration-2'>Information</h4>
        <p>About Us</p>
        <p>Latest Post</p>
        <p>Selling Tips</p>
        <p>Advertising</p>
        <p>Contact Us</p>
      </div>
      <div className='font-extralight'>
        <h4 className='font-bold underline underline-offset-10 my-2 decoration-2'>My Account</h4>
        <NavLink to='/user'><p>My Account</p></NavLink>
        <NavLink to='/login'><p>Login/Register</p></NavLink>
        <p>Cart</p>
        <p>Without</p>
        <p>Order History</p>
      </div>
      <div className='font-extralight'>
        <h4 className='font-bold underline underline-offset-10 my-2 decoration-2'>Help & Support</h4>
        <p>How To Shop</p>
        <p>Payment</p>
        <p>Refund</p>
        <p>Delivery</p>
        <p>Privacy & Cookie Policy</p>
      </div>
    </div>
  )
}

export default Footer
