/** Objeto de configuración centralizado para los endpoints de la aplicación **/
export const API_ENDPOINTS = {
  
  /** Endpoints relacionados con la autenticación y gestión de usuarios **/
  USERS: {
    LOGIN: '/users/login',
    REGISTER: '/users/register',
  },
  
  /** Endpoints relacionados con cuentas, saldos y transacciones bancarias **/
  ACCOUNTS: {
    GET_DETAILS: '/accounts/details', // Trae balance y transacciones en una sola llamada
    DEPOSIT: '/accounts/deposit', // Registrar depósito
    TRANSFER: '/accounts/transfer', // Hacer transferencia
  }
};

export default API_ENDPOINTS;
