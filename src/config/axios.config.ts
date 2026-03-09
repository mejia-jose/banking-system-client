import axios from 'axios';
import { useAuthStore } from '../store/auth.store';

/**
 * Instancia centralizada de Axios.
 * Actúa como la "Capa Middleware" del Frontend para interceptar
 * peticiones y respuestas antes de que lleguen a los componentes.
 */
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Interceptor de Peticiones (Request Middleware)
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // Obtenemos el token directamente del estado de Zustand
    const token = useAuthStore.getState().token;
    
    // Si existe el token, lo agregamos a los headers de autorización
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Interceptor de Respuestas (Response Middleware)
 */
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Si la API responde con un error 401 (No Autorizado) o 403 (Prohibido)
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // Usamos la acción de Zustand para limpiar toda la sesión de forma consistente
      useAuthStore.getState().setLogout();
      
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    
    // Extraer el mensaje de error de la estructura específica del backend
    // Estructura: { error: { message: ... } } o fallback a { message: ... }
    const errorMessage = 
      error.response?.data?.error?.message || 
      error.response?.data?.message || 
      'Ocurrió un error de conexión con el servidor';

    const customError = new Error(errorMessage);
    
    return Promise.reject(customError);
  }
);

export default axiosInstance;
