import React from 'react'
import { NavLink } from 'react-router'

const Login = () => {
  return (
    <div className='w-full h-screen flex justify-center items-center'>
        <div className='w-[400px] p-4 grid grid-cols-1 border'>
            <form className='space-y-5'>
                <input type='email' placeholder='Email Address' className='w-full p-2'/>
                <input type='password' placeholder='Password' className='w-full p-2'/>
                <NavLink to={'/home'}><button type='submit' className='text-white bg-blue-500 text-xl p-2 px-15'>
                  Submit
                </button></NavLink>
                <NavLink to={'/register'}><p>Vous n'avez pas de compte? <span className='text-blue-500 underline'>Créer un compte</span></p></NavLink>
            </form>
        </div>
      
    </div>
  )
}

export default Login
