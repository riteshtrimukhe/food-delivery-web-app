import React from 'react'
import Menubar from './components/Menubar/Menubar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import ContactUs from './pages/Contact Us/ContactUs'
import Explore from './pages/Explore/Explore'
import { ToastContainer } from 'react-toastify';
import FoodDetails from './components/FoodDetails/FoodDetails'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import MyOrder from './pages/MyOrder/MyOrder'

const App = () => {
  return (
    <div>
      <Menubar/>
      <ToastContainer/>
      
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/contactus' element={<ContactUs/>}></Route>
        <Route path='/explore' element={<Explore/>}></Route>
        <Route path='/fooddetails/:id' element={<FoodDetails/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/order' element={<PlaceOrder/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/myorders' element={<MyOrder/>}></Route>

      </Routes>
    </div>
  )
}

export default App
