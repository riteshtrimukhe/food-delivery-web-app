import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchSingleFood } from '../../service/foodService';
import { StoreContext } from '../../context/StoreContext';
import { toast } from 'react-toastify';
import axios from 'axios'
import { API_URL } from '../../utils/constants'

const FoodDetails = () => {
    const {fetchCartList} = useContext(StoreContext)
    const navigate = useNavigate();

    const {id} = useParams();
    const [data, setData] = useState([])

    const fetchfoodDetails= async(id)=>{
        const response = await fetchSingleFood(id);
        setData(response)
    }

    useEffect(()=>{
        fetchfoodDetails(id)
    },[id])

     const addToCart = async () => {
    try {
      const response = await axios.post(
        `${API_URL}/api/cart/add`,
        {
          foodId: data.id,
          quantity: 1, // default quantity
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        toast.success(response.data); // "Item added successfully"
        // ✅ refresh cart from backend
        fetchCartList();
        navigate("/cart");
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data);
      } else {
        toast.error("Unable to add item to cart");
      }
    }
  };
  return (
    <div>
        <section className="">
            <div className="container px-4 px-lg-5 my-5">
                <div className="row gx-4 gx-lg-5 align-items-center">
                    <div className="col-md-6"><img className="card-img-top mb-5 mb-md-0" src={`${API_URL}/${data.imageUrl}`} height={500} width={700} alt="..." /></div>
                    <div className="col-md-6">
                        <h1 className=" fs-2">Category: <span className=' bg-warning rounded-3 px-1'>{data.category}</span></h1>
                        <h1 className="display-5 fw-bolder">{data.name} {data.category}</h1>
                        <div className="fs-5 mb-5">
                            
                            <span>&#8377;{data.price}.00</span>
                        </div>
                        <p className="lead">{data.description}</p>
                        <div className="d-flex">
                            
                            <button className="btn btn-outline-dark flex-shrink-0" type="button" onClick={addToCart}>
                                <i className="bi-cart-fill me-1"></i>
                                Add to cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default FoodDetails