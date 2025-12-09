import Registration from './Pages/Registration'
import Login from './Pages/Login'
import { createBrowserRouter, Route, RouterProvider, Routes } from 'react-router'
import Home from './Pages/Home'
import Product from './Pages/Product'
import Shop from './Pages/Shop'
import Contact from './Pages/Contact'
import UserProfile from './Pages/UserProfile'
import { createRoutesFromElements } from 'react-router'
import RootLayer from './Layout/RootLayer'
import { Navigate } from 'react-router'
import NotFound from './Components/NotFound'

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Registration />} />
        
        <Route element={<RootLayer />} >
          <Route path='/home' element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/product' element={<Product />} />
          <Route path='/user' element={<UserProfile />} />
          <Route path='*' element={<NotFound />} />          
        </Route>
      </Route>
    )
  )

  return (
      <RouterProvider router={router}>

      </RouterProvider>
  )
}

export default App
