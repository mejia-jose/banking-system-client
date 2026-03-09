import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthState, User } from './interfaces/auth.store.interface';

/** Store global de Zustand para manejar la sesión persistiendo via localStorage **/
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      /** Guardamos token en el estado global (Zustand lo persiste automáticamente) **/
      setLogin: (user: User, token: string) => {
        set({
          user,
          token,
          isAuthenticated: true,
        });
      },

      /** Limpiamos el token del estado (Zustand limpia la persistencia) **/
      setLogout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      /** Nombre clave en localStorage donde vivirá nuestro estado **/
      name: 'auth-storage',
    }
  )
);
