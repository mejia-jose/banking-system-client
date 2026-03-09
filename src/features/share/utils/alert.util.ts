import Swal from 'sweetalert2';

/**
 * Configuración base para un Toast de SweetAlert2
 * Aparece arriba a la derecha, sin botón de confirmación, y se cierra solo tras 3 segundos.
 */
const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer);
    toast.addEventListener('mouseleave', Swal.resumeTimer);
  }
});

/**
 * Muestra una notificación Toast de éxito
 * @param title Título del mensaje
 */
export const showSuccessToast = (title: string) => {
  Toast.fire({
    icon: 'success',
    title
  });
};

/**
 * Muestra una notificación Toast de error
 * @param title Título del mensaje
 */
export const showErrorToast = (title: string) => {
  Toast.fire({
    icon: 'error',
    title
  });
};

/**
 * Muestra una notificación Toast de advertencia/información
 * @param title Título del mensaje
 */
export const showInfoToast = (title: string) => {
  Toast.fire({
    icon: 'info',
    title
  });
};
