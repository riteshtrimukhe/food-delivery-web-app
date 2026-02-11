import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {assets} from '../../assets/assets'

const Sidebar = ({sideBarVisible}) => {
    

  return (
    <div>
        {/* <!-- Sidebar--> */}
            <div className={` border-end bg-white ${sideBarVisible ? 'd-block' : 'd-none'} d-lg-block`} id="sidebar-wrapper">
                <div className="sidebar-heading border-bottom bg-light">
                    <img src={assets.logo} alt="" height={32} width={32}/>
                </div>
                <div className="list-group list-group-flush">
                    <Link className="list-group-item list-group-item-action list-group-item-light p-3" to='/add'>
                    <i className="bi bi-plus-circle-fill me-2"></i> Add Food</Link>
                    <Link className="list-group-item list-group-item-action list-group-item-light p-3" to='/list'>
                    <i className="bi bi-card-checklist me-2"></i> List Food</Link>
                    <Link className="list-group-item list-group-item-action list-group-item-light p-3" to='/orders'>
                    <i className="bi bi-bag-check-fill me-2"></i> Orders</Link>
                    
                </div>
            </div>
    </div>
  )
}

export default Sidebar