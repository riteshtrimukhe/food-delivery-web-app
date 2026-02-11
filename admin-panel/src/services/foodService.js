import axios from 'axios'
import { toast } from 'react-toastify'
import { API_URL } from '../utils/constants'

const FOOD_API_URL = `${API_URL}/api/food/`
export const addFood = async (foodData, image)=>{

    const formData = new FormData()
  formData.append('food', new Blob([JSON.stringify(foodData)], { type: 'application/json' }))
  formData.append('image', image)

  try {
    await axios.post(FOOD_API_URL+"add", formData, {headers:{"Content-Type":'multipart/form-data'}})
    
  } catch (error) {
    console.log("error ",error)
    throw error;
    
  }
}

export const getFoodList= async()=>{
    try {
        const response = await axios.get(FOOD_API_URL+'getfoods')
        if (!response.status==200) {
            toast.success("Error Fetching food list")
        }
    return response.data
    } catch (error) {
        throw error
    }
}

export const deleteFooditem = async(foodId)=>{
    const response =  await axios.delete(FOOD_API_URL+'delete/'+foodId)
    if (response.status == 200) {
      toast.success("Food Removed")
    }else{
      toast.error("Error occur while removing food")
    }
}
    