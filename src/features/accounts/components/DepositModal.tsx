import React from 'react';
import { Modal, Form, Button, InputGroup, Spinner } from 'react-bootstrap';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { type DepositModalProps } from '../interfaces/account.interface';
import { registerDeposit } from '../services/account.service';
import { showSuccessToast, showErrorToast } from '../../share/utils/alert.util';

/** Ventana emergente (modal) que permite registrar un nuevo depósito de dinero a la cuenta **/
const DepositModal: React.FC<DepositModalProps> = ({ show, onHide, accountNumber, onSuccess }) => {

    /** Configuración de validación con Yup **/
    const validationSchema = Yup.object({
        amount: Yup.number()
            .required('El monto es obligatorio')
            .positive('El monto debe ser mayor a 0')
            .min(1, 'El depósito mínimo es de $1.00'),
        description: Yup.string()
            .max(100, 'El concepto no puede exceder los 100 caracteres')
            .optional()
    });

    /** Gestión del formulario con Formik **/
    const formik = useFormik({
        initialValues: {
            amount: '',
            description: ''
        },
        validationSchema,
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            try {
                const response = await registerDeposit({
                    AccountNumber: accountNumber,
                    amount: Number(values.amount),
                    description: values.description
                });

                showSuccessToast(response.message || 'Depósito realizado con éxito');

                resetForm();
                onHide();

                /** Disparamos el refresco del dashboard si la prop existe **/
                if (onSuccess) onSuccess();

            } catch (error: any) {
                showErrorToast(error.message || 'No se pudo procesar el depósito');
            } finally {
                setSubmitting(false);
            }
        }
    });

    /** Resetear el formulario al cerrar el modal manualmente **/
    const handleClose = () => {
        formik.resetForm();
        onHide();
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton className="border-0 pb-0">
                <Modal.Title style={{ color: '#3b82f6', fontWeight: 'bold' }}>
                    <i className="bi bi-cash-coin me-2"></i>Depositar Dinero
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className="p-4">
                <p className="text-muted mb-4">Ingresa el monto que deseas añadir a tu cuenta de forma inmediata.</p>

                <Form onSubmit={formik.handleSubmit}>
                    <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold">Monto a Depositar</Form.Label>
                        <InputGroup className="has-validation">
                            <InputGroup.Text className={`bg-light ${formik.touched.amount && formik.errors.amount ? 'border-danger text-danger' : ''}`}>
                                $
                            </InputGroup.Text>
                            <Form.Control
                                type="number"
                                name="amount"
                                placeholder="0.00"
                                value={formik.values.amount}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                isInvalid={formik.touched.amount && !!formik.errors.amount}
                            />
                            <Form.Control.Feedback type="invalid">
                                {formik.errors.amount}
                            </Form.Control.Feedback>
                        </InputGroup>
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold">Concepto</Form.Label>
                        <Form.Control
                            type="text"
                            name="description"
                            placeholder="Ej. Depósito de ahorro"
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            isInvalid={formik.touched.description && !!formik.errors.description}
                        />
                        <Form.Control.Feedback type="invalid">
                            {formik.errors.description}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Button
                        variant="primary"
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="w-100 py-2 fw-bold d-flex justify-content-center align-items-center"
                        style={{ backgroundColor: '#3b82f6', borderColor: '#3b82f6' }}
                    >
                        {formik.isSubmitting ? (
                            <>
                                <Spinner animation="border" size="sm" className="me-2" />
                                Procesando...
                            </>
                        ) : 'Confirmar Depósito'}
                    </Button>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default DepositModal;
