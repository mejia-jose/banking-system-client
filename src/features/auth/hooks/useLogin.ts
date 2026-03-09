import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { loginUser } from '../services/login.service';
import type { LoginCredentials } from '../interfaces/auth.interface';
import { useAuthStore } from '../../../store/auth.store';
import { showSuccessToast, showErrorToast } from '../../share/utils/alert.util';

/** Hook personalizado para gestionar el estado, validación y lógica del inicio de sesión con Formik **/
export const useLogin = () => {
  const navigate = useNavigate();
  const setLogin = useAuthStore((state) => state.setLogin);

  const formik = useFormik<LoginCredentials>({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email('Correo electrónico inválido')
        .required('El correo es obligatorio'),
      password: Yup.string()
        .required('La contraseña es obligatoria')
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const response = await loginUser(values);
        const userData = response.data;

        setLogin({
          fullName: userData.fullName,
          email: userData.email,
        }, userData.token);
        
        showSuccessToast('¡Bienvenido de nuevo!'); // <-- Toast de Éxito
        navigate('/dashboard');
      } catch (err: any) {
        showErrorToast(err.message || 'Error al conectar con el servidor.'); // <-- Toast de Error
      } finally {
        setSubmitting(false);
      }
    }
  });

  return { formik };
};
