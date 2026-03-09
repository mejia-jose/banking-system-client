import { useState, useEffect } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';

import LoginPage from '../features/auth/pages/LoginPage';
import RegisterPage from '../features/auth/pages/RegisterPage';
import DashboardPage from '../features/accounts/pages/DashboardPage';
import NotFound from '../features/share/pages/404';
import Loanding from '../features/share/Layout/Loanding';

import { PrivateRoute } from '../core/components/PrivateRoute';
import { PublicRoute } from '../core/components/PublicRoute';

/** Permite manejar las rutas de la aplicación con protección de Auth Guards **/

function AppRouter() {

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) { return <Loanding />; }

    return (
        <div className="App">
            <BrowserRouter basename="/">
                <Routes>
                    {/* Rutas Públicas: Solo accesibles si NO estás logueado */}
                    <Route element={<PublicRoute />}>
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                    </Route>

                    {/* Rutas Privadas: Solo accesibles si SÍ estás logueado */}
                    <Route element={<PrivateRoute />}>
                        <Route path="/dashboard" element={<DashboardPage />} />
                        {/* Aquí irán las futuras rutas de Profile, Transfers, etc. */}
                    </Route>

                    {/* Redirecciones por defecto */}
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default AppRouter;