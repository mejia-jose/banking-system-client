/** Definición de la respuesta esperada al hacer login **/
export interface LoginResponse {
  message: string;
  data: {
    token: string;
    isLogin: boolean;
    email: string;
    fullName: string;
  };
}

/** Definición de los datos enviados en el login **/
export interface LoginCredentials {
  email: string;
  password?: string;
  username?: string; 
}

/** Definición de los datos enviados en el registro **/
export interface RegisterData {
  fullName: string;
  email: string;
  password?: string;
}
