import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'
import { API_URL } from '../../utils/constants'


const FoodItem = ({name,id, description, price, category, imageUrl}) => {
    const {increaseQty, decreaseQty, quantity} = useContext(StoreContext);
  return (
    <div className='col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center'>
            <div className="card my-2 text-decoration-none" style={{"max-width":" 320px"}}>
              <Link to={`/fooddetails/${id}`}>
              <img src={`${API_URL}/${imageUrl}`} className="card-img-top" alt="Product Image" height={250}/>
              </Link>
              
              <div className="card-body">
                <h5 className="card-title">{name+" "+category}</h5>
                
                <p className="card-text">{description}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="h5 mb-0">&#8377;{price}.00</span>
                  <div>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-fill text-warning"></i>
                    <i className="bi bi-star-half text-warning"></i>
                    <small className="text-muted">(4.5)</small>
                  </div>
                </div>
              </div>
              <div className="card-footer d-flex justify-content-between bg-light">
               <Link to={`/fooddetails/${id}`}><button className="btn btn-warning btn-sm" >View Food</button></Link> 
                
              </div>
            </div>
          </div>
  )
}

export default FoodItem