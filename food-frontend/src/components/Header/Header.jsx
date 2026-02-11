import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className="p-2 mb-4 bg-light rounded-3 mt-1">
        <div className="container-fluid py-5">
            <h3 className="display-5 fw-bold">Order Your Favorite Food Here</h3>
            <p className="col-md-8 fs-4">Discover the best food and drinks in Mumbai</p>
            <Link to='/explore' className='btn btn-warning '>Explore</Link>
        </div>
    </div>
  )
}

export default Header