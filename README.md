# BankingSystem Client - React v19 + Bootstrap 5

# Descripción de la app

1. **Nombre**: BankingSystem Client
2. **Descripción**: 
   BankingSystem Client es una aplicación web moderna que sirve como frontend para un sistema bancario básico. Construida con **React 19** y **Vite**, permite a los usuarios gestionar identidades, apertura de cuentas, depósitos, transferencias y consultas de saldo de manera segura y eficiente.


# Funcionalidades

1. **Gestión de Identidades**
   - Registro de nuevos usuarios con validación de datos personales.
   - Inicio de sesión seguro mediante credenciales.
   - Manejo de sesiones persistentes mediante tokens JWT.

2. **Gestión de Cuentas**
   Visualización de saldos actualizados y detalles de transacciones con persistencia de datos a través de una API REST.

3. **Operaciones Financieras**
   - **Depósitos**: Permite ingresar fondos a la cuenta de forma rápida y segura.
   - **Transferencias**: Facilita el envío de dinero entre cuentas con validaciones instantáneas.

4. **Historial y Dashboard**
   - Visualización clara de movimientos financieros mediante tablas dinámicas.
   - Identificación visual de tipos de transacciones (Créditos/Débitos) para una mejor lectura del flujo de dinero.

5. **Autenticación y Seguridad**
   - Sistema completo de inicio de sesión y registro de usuarios.
   - Manejo de identidad basado en **JWT (JSON Web Tokens)** persistidos mediante Zustand.
   - Middleware de Axios para inyectar automáticamente el token de autorización (`Bearer`) y manejar la expiración de sesión.

6. **Interfaz Responsiva**
   - Diseño moderno y adaptativo utilizando **Bootstrap 5** y **Bootstrap Icons**.
   - Componentes optimizados para dispositivos móviles, tablets y escritorio.

# Arquitectura del Proyecto

- El proyecto sigue una **arquitectura basada en Features (funcionalidades)**, donde cada módulo agrupa de forma cohesionada todos los elementos relacionados con un dominio específico de la aplicación.
- Se separa la lógica de negocio de la interfaz de usuario mediante hooks personalizados y servicios especializados.

- **Estructura de directorios**:
    ```bash
    src/
    ├── config/            # Configuración de Axios y variables de entorno.
    ├── core/              # Componentes compartidos, layouts globales y estilos base.
    ├── features/          # Funcionalidades principales del sistema.
    │   ├── accounts/      # Lógica de depósitos, transferencias y saldos.
    │   ├── auth/          # Gestión de inicio de sesión y registro.
    │   └── share/         # Componentes reutilizables específicos de features.
    ├── routes/            # Configuración de navegación y rutas protegidas.
    └── store/             # Gestión de estado global con Zustand (Auth store).

- **¿Por qué esta arquitectura?**
  - **Escalabilidad**: Facilita la adición de nuevos módulos bancarios sin afectar la lógica existente.
  - **Mantenibilidad**: Código organizado por dominio funcional, reduciendo el tiempo de depuración.
  - **Separación de responsabilidades**: Clara distinción entre la gestión de estado, servicios de API y componentes visuales.
  - **Reutilización**: Facilita el uso de componentes de UI comunes en diferentes features.

# Decisiones Técnicas y Por Qué

- **React 19 + Vite**
  Elegidos por su altísimo rendimiento en desarrollo y optimización de bundles para producción, asegurando una carga casi instantánea.

- **Zustand**
  Se seleccionó para el manejo del estado global por ser extremadamente ligero, rápido y tener una curva de aprendizaje menor que Redux, permitiendo un flujo de datos predecible.

- **Formik & Yup**
  Utilizados en formularios críticos (transferencias, depósitos) para garantizar validaciones del lado del cliente robustas y una experiencia de usuario fluida.

- **Axios con Interceptores**
  Implementado como capa middleware para centralizar la lógica de seguridad (tokens JWT) y el manejo global de errores de la API.

- **SweetAlert2**
  Se integra para proporcionar notificaciones y confirmaciones visualmente atractivas al usuario tras completar transacciones exitosas o encontrar errores.

- **React Router 7**
  Permite una navegación fluida entre el dashboard, el historial y las vistas de autenticación, gestionando el acceso mediante guards de sesión.

# Stack Tecnológico

- **React 19**: Biblioteca principal para la interfaz de usuario.
- **Zustand**: Gestión de estado global (Auth & Session).
- **Bootstrap 5 & React-Bootstrap**: Estilizado moderno y responsivo.
- **Axios**: Cliente HTTP para integración con la API REST del backend.
- **Formik & Yup**: Manejo y validación de formularios complejos.
- **SweetAlert2**: Alertas de confirmación y feedback visual.
- **Vite**: Herramienta de construcción y entorno de desarrollo.
- **TypeScript**: Tipado estático para mayor seguridad en el desarrollo.

# Configuración del Proyecto

- **Instalar dependencias**
    ```bash
    npm install

- **Configurar variables de entorno**
    Crear un archivo `.env` basado en `.env.example` con la URL de la API:
    ```bash
    VITE_API_URL=http://localhost:3000/api

- **Ejecutar la aplicación**
    ```bash
    npm run dev
