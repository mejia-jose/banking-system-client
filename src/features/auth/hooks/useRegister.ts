import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { registerUser } from '../services/register.service';
import type { RegisterData } from '../interfaces/auth.interface';
import { showSuccessToast, showErrorToast } from '../../share/utils/alert.util';

/** Extiende RegisterData para manejar confirmación de contraseña **/
interface RegisterFormState extends RegisterData {
  confirmPassword?: string;
}

/** Hook personalizado para gestionar el estado, validación y lógica del registro con Formik **/
export const useRegister = () => {
  const navigate = useNavigate();

  const formik = useFormik<RegisterFormState>({
    initialValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: ''
    },
    validationSchema: Yup.object({
      fullName: Yup.string()
        .min(3, 'El nombre debe tener al menos 3 caracteres')
        .required('El nombre completo es obligatorio'),
      email: Yup.string()
        .email('Correo electrónico inválido')
        .required('El correo es obligatorio'),
      password: Yup.string()
        .min(6, 'La contraseña debe tener al menos 6 caracteres')
        .required('La contraseña es obligatoria'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Las contraseñas no coinciden')
        .required('Debes confirmar tu contraseña')
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const { confirmPassword, ...registerPayload } = values; 
        await registerUser(registerPayload);
        
        showSuccessToast('¡El usuario se ha creado correctamente!'); // <-- Toast de Éxito
        navigate('/login');
      } catch (err: any) {
        showErrorToast(err.message || 'Error al registrar el usuario.'); // <-- Toast de Error
      } finally {
        setSubmitting(false);
      }
    }
  });

  return { formik };
};
