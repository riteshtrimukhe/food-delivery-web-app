import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import AddFood from './pages/AddFood/AddFood'
import FoodList from './pages/FoodList/FoodList'
import Orders from './pages/Orders/Orders'
import Sidebar from './components/Sidebar/Sidebar'
import Menubar from './components/Menubar/Menubar'
 import { ToastContainer } from 'react-toastify';

const App = () => {
  const [sideBarVisible, setSideBarVisible] = useState(true);

    const toggleSidebar = ()=> {
        setSideBarVisible(!sideBarVisible);
    }
  return (
    <div className="d-flex" id="wrapper">
            
            <Sidebar sideBarVisible={sideBarVisible}/>
            <div id="page-content-wrapper">
                <Menubar toggleSidebar={toggleSidebar}/>
                <ToastContainer/>
               
                {/* <!-- Page content--> */}
                <div className="container-fluid">
                    <Routes>
                      <Route path='/add' element={<AddFood/>}></Route>
                      <Route path='/list' element={<FoodList/>}></Route>
                      <Route path='/orders' element={<Orders/>}></Route>
                      <Route path='/' element={<FoodList/>}></Route>
                    </Routes>
                </div>
            </div>
        </div>
  )
}

export default App