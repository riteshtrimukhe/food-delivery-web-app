import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { API_URL } from '../utils/constants'

export const registerUser = async (data)=>{
    try {
        const response = await axios.post(`${API_URL}/api/register`,data)
        return response
    } catch (error) {
        throw new Error("unable to register");
    }
     
}

export const loginUser = async (data)=>{
    try {
        const response = await axios.post(`${API_URL}/api/login`, data)
        return response
    } catch (error) {
        throw error;
    }
}