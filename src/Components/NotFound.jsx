import React from 'react'
import { useNavigate } from 'react-router'

const NotFound = () => {
    const Navigate = useNavigate()
  return (
    <div className='flex flex-col w-full h-65 justify-center items-center'>
      <h1 className='text-6xl'><b>404 Page Not Found</b></h1>
      <button className='border border-black rounded-md  m-4 cursor-pointer' onClick={() => Navigate("/home")}>Go To Homepage</button>
    </div>
  )
}

export default NotFound
