import { Modal, Form, Button, InputGroup, Spinner } from 'react-bootstrap';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { type TransferModalProps } from '../interfaces/account.interface';
import { registerTransfer } from '../services/account.service';
import { showSuccessToast, showErrorToast } from '../../share/utils/alert.util';

/** Ventana emergente (modal) que muestra el formulario para transferir dinero a un tercero **/
const TransferModal: React.FC<TransferModalProps> = ({ show, onHide, balance, currency, sourceAccountNumber, onSuccess }) => {

    const validationSchema = Yup.object({
        destinationAccount: Yup.string()
            .required('La cuenta destino es obligatoria'),
        amount: Yup.number()
            .required('El monto es obligatorio')
            .positive('El monto debe ser mayor a 0')
            .max(balance, `Saldo insuficiente. Máximo: ${balance}`),
        description: Yup.string()
            .max(100, 'El concepto no puede exceder los 100 caracteres')
            .optional()
    });

    const formik = useFormik({
        initialValues: {
            destinationAccount: '',
            amount: '',
            description: ''
        },
        validationSchema,
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            try {
                const response = await registerTransfer({
                    SourceAccountNumber: sourceAccountNumber,
                    DestinationAccountNumber: values.destinationAccount,
                    amount: Number(values.amount),
                    description: values.description
                });

                showSuccessToast(response.message || 'Transferencia realizada con éxito');

                resetForm();
                onHide();

                if (onSuccess) onSuccess();

            } catch (error: any) {
                showErrorToast(error.message || 'No se pudo procesar la transferencia');
            } finally {
                setSubmitting(false);
            }
        }
    });

    const handleClose = () => {
        formik.resetForm();
        onHide();
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton className="border-0 pb-0">
                <Modal.Title style={{ color: '#3b82f6', fontWeight: 'bold' }}>
                    <i className="bi bi-send me-2"></i>Transferir Dinero
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className="p-4">
                <p className="text-muted mb-4">Envía dinero a otras cuentas de forma segura y rápida.</p>

                <Form onSubmit={formik.handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Cuenta Destino</Form.Label>
                        <InputGroup className="has-validation">
                            <InputGroup.Text className={`bg-light ${formik.touched.destinationAccount && formik.errors.destinationAccount ? 'border-danger text-danger' : ''}`}>
                                <i className="bi bi-person"></i>
                            </InputGroup.Text>
                            <Form.Control
                                type="text"
                                name="destinationAccount"
                                placeholder="Número de cuenta o correo"
                                value={formik.values.destinationAccount}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                isInvalid={formik.touched.destinationAccount && !!formik.errors.destinationAccount}
                            />
                            <Form.Control.Feedback type="invalid">
                                {formik.errors.destinationAccount}
                            </Form.Control.Feedback>
                        </InputGroup>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Monto</Form.Label>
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
                        <Form.Text className="text-muted">
                            Máximo disponible: {formatCurrency(balance)}
                        </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label className="fw-semibold">Concepto (Opcional)</Form.Label>
                        <Form.Control
                            type="text"
                            name="description"
                            placeholder="Ej. Pago de alquiler"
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
                        ) : 'Confirmar Transferencia'}
                    </Button>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default TransferModal;
