import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/auth.store';

/**
 * Componente que protege las rutas privadas (como el Dashboard).
 * Si el usuario no está autenticado o no hay token, lo redirige al Login.
 * Si está autenticado, renderiza las rutas hijas (<Outlet />).
 */
export const PrivateRoute = () => {
    const { isAuthenticated, token } = useAuthStore();

    // Verificamos si existe la sesión válida
    if (!isAuthenticated || !token) {
        return <Navigate to="/login" replace />;
    }

    // Si está autenticado, permitimos el acceso a las rutas anidadas
    return <Outlet />;
};
