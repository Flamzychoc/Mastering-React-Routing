import React from 'react'
import image1 from '../assets/image1.jpg'
import image2 from '../assets/image2.jpg'
import image3 from '../assets/image3.jpg'
import image4 from '../assets/image4.jpg'
import image5 from '../assets/image5.jpg'
import image6 from '../assets/image6.jpg'
import image7 from '../assets/image7.jpg'
import image8 from '../assets/image8.jpg'
import lester from '../assets/lester.jpg'
const Home = () => {
  return (
    <div className='w-full p-2 flex flex-col'>
        <div className='grid grid-cols-3 gap-2'>
            <div className='bg-gray-300 col-span-2 row-span-2 p-2'>
                <img src={image1} alt=''/>
            </div>
            <div className='bg-gray-200 p-2'>
                <img className='' src={image1}  alt=''/>
            </div>
            <div className='bg-gray-200 p-2'>
                <img className='' src={image1} alt=''/>
            </div>
        </div>
        <div className='w-full flex justify-between p-2 bg-gray-100'>
            <h2 className='text-2xl font-bold'>Exclusive Products</h2>
            <div className='flex justify-around gap-2'>
                <p>Best Sellers</p>
                <p>Products</p>
                <p>New Arrival</p>
                <p>Special Offers</p>
            </div>
        </div>
        <div className='h-full w-full grid grid-cols-4 gap-2'>
                <div className='bg-gray-300 p-2'>
                    <img src={image2} alt=''/>
                </div>
                <div className='bg-gray-300 p-2'>
                    <img src={image3} alt=''/>
                </div>
                <div className='bg-gray-300 p-2'>
                    <img src={image4} alt=''/>
                </div>
                <div className='bg-gray-300 p-2'>
                    <img src={image5} alt=''/>
                </div>
                <div className='bg-gray-300 p-2'>
                    <img src={image6} alt=''/>
                </div>
                <div className='bg-gray-300 p-2'>
                    <img src={image7} alt=''/>
                </div>
                <div className='bg-gray-300 p-2'>
                    <img src={image8} alt=''/>
                </div>
                <div className='bg-gray-300 p-2'>
                    <img src={lester} alt=''/>
                </div>
            </div>
      
    </div>
  )
}

export default Home
