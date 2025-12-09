import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { Outlet, Route, Routes } from 'react-router'
import Login from '../Pages/Login'

const RootLayer = () => {
  return (
    <div>
      <Navbar />
      <Outlet />   
      <Footer />   
    </div>
  )
}

export default RootLayer
