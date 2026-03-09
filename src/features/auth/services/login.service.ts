import axiosInstance from '../../../config/axios.config';
import { API_ENDPOINTS } from '../../../config/api.config';
import type { LoginCredentials, LoginResponse } from '../interfaces/auth.interface';

/** Servicio encargado de invocar el endpoint de inicio de sesión usando Axios Middleware **/
export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  try {
    const response = await axiosInstance.post<LoginResponse>(
      API_ENDPOINTS.USERS.LOGIN, 
      credentials
    );
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};
