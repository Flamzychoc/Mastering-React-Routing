import React from 'react'
import backendDev from '../assets/backendDev.png'
import { IoLocationOutline } from "react-icons/io5";
import { FaFacebook } from "react-icons/fa";
const Contact = () => {
  return (
    <div className='w-full mt-2 mb-2 bg-cover bg-center' 
    style={{ backgroundImage: `url(${backendDev})`}}>
      <div className='flex justify-center items-center gap-8 p-10'>
        <div className='w-[350px] flex flex-col justify-center p-8 space-y-5 bg-white'>
          <h2 className='mx-auto text-2xl font-bold'>Get In touch With us</h2>
          <p className='flex items-center p-1'>
            <IoLocationOutline size={50} className='m-2'/>
            Marchee centra  a 100m a gauche de la pharmacie du soleil
          </p>
          <p className='flex items-center p-1'>
            <IoLocationOutline size={50} className='m-2'/>
            Marchee centra  a 100m a gauche de la pharmacie du soleil
          </p>
          <p className='flex items-center p-1'>
            <FaFacebook size={30} className='m-2'/>
            Page Page
          </p>
        </div>
        <div>
          <form className='md:w-[350px] w-51 flex flex-col items-center'>
            <input type='text' placeholder='Name' className='m-2 w-full bg-white p-1'/>
            <input type='text' placeholder='Subject' className='m-2 w-full bg-white p-1'/>
            <textarea rows={7} className='m-2 w-full bg-white p-1'>message</textarea>        
          </form>
        </div>  
      </div>
    </div>
  )
}

export default Contact
