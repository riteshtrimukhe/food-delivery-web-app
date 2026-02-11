import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
import { deleteFooditem, getFoodList } from '../../services/foodService';
import { API_URL } from '../../utils/constants';


const FoodList = () => {
  const [list, setList] = useState([])
  const fetchList = async() => {
    setList(await getFoodList())
  }

   useEffect(() => {
    fetchList();
  }, []);

  const removeFood = async (foodId)=>{
    await deleteFooditem(foodId)
    fetchList();
  }
  return (
    <div className="py-5 row  justify-content-center">
      <div className="col-10 card table-responsive">
        <table className='table'>
          <thead className=' '>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody >
            {
              list.map((item, index) =>{
                return (
            

                    <tr className=''>
                    <td>
                      <img src={`${API_URL}/${item.imageUrl}`} alt="" height={50} width={50}/>
                    </td>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>&#8377;{item.price}.00</td>
                    <td className=' text-danger'>
                      <i className="bi bi-trash" onClick={()=> removeFood(item.id)}></i>
                    </td> 
                    
                  </tr>

        
                  
                )
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default FoodList