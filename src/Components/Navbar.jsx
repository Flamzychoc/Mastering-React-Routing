import React from 'react'
import light from '../assets/light-bulb.jpg'
import { CiHeart } from "react-icons/ci";
import { LuShoppingCart } from "react-icons/lu";
import { IoSearchOutline } from "react-icons/io5";
import { Link, NavLink } from 'react-router';

const Navbar = () => {
  return (
    <div className='w-full flex flex-col justify-center p-[15px 8%] bg-gray-50'>
        <div className='flex justify-around items-center p-2'>
            <div className='flex items-center justify-between w-full p-3'>
                <h3 className='font-bold md:text-2xl text-xl flex items-center'>
                    <img src={light} alt='' width={30} className='mr-2'/>
                    Marketo
                </h3>
                <div className='flex w-fit'> 
                    <select className='p-1 shadow-md text-gray-300 max-md:w-20 ml-2' defaultValue={0}>
                        <option value={0} disabled>All Categories</option>
                        <option value={1}>item1</option>
                        <option value={2}>item2</option>
                        <option value={3}>item3</option>
                    </select>

                <input type='text' placeholder='search' className='p-1 max-sm:w-20'/>
                <IoSearchOutline className='bg-blue-500 text-white' size={35}/>
                </div>
                <div className='flex gap-5'>
                    <CiHeart size={30} /> 
                    <LuShoppingCart size={30}/>
                </div>

            </div>
        </div>
        <div className='p-2 flex justify-around items-center'>    
            
            <ul className='flex justify-between items-center w-full border-t px-2'>
                <select className='text-gray-200 p-2 bg-blue-500 px-6 border-t border-blue-500' defaultValue={0}>
                    <option disabled value={0} className='text-blue-300'>All Categories</option>
                    <option value='1'>category1</option>
                    <option value='2'>category2</option>
                </select>
                <NavLink to={'/home'}><li>Home</li></NavLink>
                <NavLink to={'/shop'}><li>Shop</li></NavLink>
                <NavLink to={'/contact'}><li>Contact us</li></NavLink>
                <NavLink to={'/product'}><li>Promotions</li></NavLink>
            </ul>
        </div>
        <div className='w-full flex items-center p-2 bg-zinc-200 text-blue-700'>
            <NavLink >Accueil | Product | Product Name</NavLink>
        </div>    
    </div>
  )
}

export default Navbar
