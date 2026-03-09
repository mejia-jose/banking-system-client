import axiosInstance from '../../../config/axios.config';
import { API_ENDPOINTS } from '../../../config/api.config';
import type { RegisterData } from '../interfaces/auth.interface';

/** Servicio encargado de invocar el endpoint de registro usando Axios Middleware **/
export const registerUser = async (userData: RegisterData): Promise<void> => {
  try {
    const response = await axiosInstance.post(
      API_ENDPOINTS.USERS.REGISTER, 
      userData
    );
    return response.data;
  } catch (error) {
    console.error('Register error:', error);
    throw error;
  }
};
