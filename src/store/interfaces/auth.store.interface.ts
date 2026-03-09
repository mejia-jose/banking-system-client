/** Estructura de la información del usuario en el estado global **/
export interface User {
  id?: string;
  fullName: string;
  email: string;
}

/** Interfaz del estado global de Autenticación **/
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  
  /** Acción para iniciar sesión: guarda usuario, token y cambia el estado **/
  setLogin: (user: User, token: string) => void;
  
  /** Acción para cerrar sesión: limpia el estado y remueve el token **/
  setLogout: () => void;
}
