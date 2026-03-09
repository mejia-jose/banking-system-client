import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/auth.store';

/**
 * Componente que protege las rutas públicas de autenticación (Login, Register).
 * Si el usuario YA ESTÁ autenticado, no debería poder ver el Login, 
 * así que lo redirigimos directamente a su Dashboard.
 */
export const PublicRoute = () => {
    const { isAuthenticated, token } = useAuthStore();

    // Si ya tiene sesión, lo mandamos al interior de la app
    if (isAuthenticated && token) {
        return <Navigate to="/dashboard" replace />;
    }

    // Si no está autenticado, le permitimos ver el Login/Register
    return <Outlet />;
};
