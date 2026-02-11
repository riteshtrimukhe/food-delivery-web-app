import axios from 'axios'
import { toast } from 'react-toastify';
import { API_URL } from '../utils/constants'

export const getFoodList= async ()=>{

    try {
        const response = await axios.get(`${API_URL}/api/food/getfoods`);
 return response.data;
    } catch (error) {
        toast.error('error fetching food data')
    }
 
}

export const fetchSingleFood = async (id)=>{
    try {
    const response = await axios.get(`${API_URL}/api/food/${id}`);
    if (response.status === 200) {
      return response.data;
    } else {
      console.warn(`Unexpected status code: ${response.status}`);
      return null;
    }
  } catch (error) {
    console.error('Error fetching food details:', error);
    return null;
  }
}

