import React from 'react';
import { Container, Row, Col, Card, Form, Button, InputGroup, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useRegister } from '../hooks/useRegister';

/** Renderiza el formulario de registro organizado con datos tipados y validado con Formik **/
const RegisterPage: React.FC = () => {
    const { formik } = useRegister();

    return (
        <div className="bg-light min-vh-100 d-flex align-items-center py-5">
            <Container>
                <Row className="justify-content-center">
                    <Col md={10} lg={7}>
                        <div className="text-center mb-4">
                            <h2 className="fw-bold" style={{ color: '#3b82f6' }}>
                                <i className="bi bi-bank2 me-2"></i>
                                Banco Caribe Central
                            </h2>
                            <p className="text-muted">Creación de cuenta nueva</p>
                        </div>

                        <Card className="shadow-sm border-0 rounded-3">
                            <Card.Body className="p-4 p-md-5">
                                <h4 className="text-center mb-4 fw-bold">Regístrate</h4>

                                <Form onSubmit={formik.handleSubmit}>
                                    <Row>
                                        <Col md={6} className="mb-3">
                                            <Form.Label>Nombre Completo</Form.Label>
                                            <InputGroup className="has-validation">
                                                <InputGroup.Text className={`bg-white text-muted ${formik.touched.fullName && formik.errors.fullName ? 'border-danger' : ''}`}>
                                                    <i className="bi bi-person"></i>
                                                </InputGroup.Text>
                                                <Form.Control
                                                    type="text"
                                                    name="fullName"
                                                    placeholder="Ej. Juan Pérez"
                                                    value={formik.values.fullName}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                    className={`border-start-0 ps-0 ${formik.touched.fullName && formik.errors.fullName ? 'is-invalid' : ''}`}
                                                />
                                                {formik.touched.fullName && formik.errors.fullName && (
                                                    <Form.Control.Feedback type="invalid">
                                                        {formik.errors.fullName}
                                                    </Form.Control.Feedback>
                                                )}
                                            </InputGroup>
                                        </Col>
                                        <Col md={6} className="mb-3">
                                            <Form.Label>Correo Electrónico</Form.Label>
                                            <InputGroup className="has-validation">
                                                <InputGroup.Text className={`bg-white text-muted ${formik.touched.email && formik.errors.email ? 'border-danger' : ''}`}>
                                                    <i className="bi bi-envelope"></i>
                                                </InputGroup.Text>
                                                <Form.Control
                                                    type="email"
                                                    name="email"
                                                    placeholder="correo@ejemplo.com"
                                                    value={formik.values.email}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                    className={`border-start-0 ps-0 ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`}
                                                />
                                                {formik.touched.email && formik.errors.email && (
                                                    <Form.Control.Feedback type="invalid">
                                                        {formik.errors.email}
                                                    </Form.Control.Feedback>
                                                )}
                                            </InputGroup>
                                        </Col>
                                    </Row>

                                    <Row className="mb-4">
                                        <Col md={6} className="mb-3 mb-md-0">
                                            <Form.Label>Contraseña</Form.Label>
                                            <InputGroup className="has-validation">
                                                <InputGroup.Text className={`bg-white text-muted ${formik.touched.password && formik.errors.password ? 'border-danger' : ''}`}>
                                                    <i className="bi bi-lock"></i>
                                                </InputGroup.Text>
                                                <Form.Control
                                                    type="password"
                                                    name="password"
                                                    placeholder="Contraseña"
                                                    value={formik.values.password}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                    className={`border-start-0 ps-0 ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`}
                                                />
                                                {formik.touched.password && formik.errors.password && (
                                                    <Form.Control.Feedback type="invalid">
                                                        {formik.errors.password}
                                                    </Form.Control.Feedback>
                                                )}
                                            </InputGroup>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Label>Confirmar Contraseña</Form.Label>
                                            <InputGroup className="has-validation">
                                                <InputGroup.Text className={`bg-white text-muted ${formik.touched.confirmPassword && formik.errors.confirmPassword ? 'border-danger' : ''}`}>
                                                    <i className="bi bi-lock-fill"></i>
                                                </InputGroup.Text>
                                                <Form.Control
                                                    type="password"
                                                    name="confirmPassword"
                                                    placeholder="Confirmar"
                                                    value={formik.values.confirmPassword}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                    className={`border-start-0 ps-0 ${formik.touched.confirmPassword && formik.errors.confirmPassword ? 'is-invalid' : ''}`}
                                                />
                                                {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                                                    <Form.Control.Feedback type="invalid">
                                                        {formik.errors.confirmPassword}
                                                    </Form.Control.Feedback>
                                                )}
                                            </InputGroup>
                                        </Col>
                                    </Row>

                                    <Button
                                        type="submit"
                                        disabled={formik.isSubmitting}
                                        className="w-100 mb-4 py-2 fw-bold d-flex justify-content-center align-items-center"
                                        style={{ backgroundColor: '#3b82f6', borderColor: '#3b82f6' }}
                                    >
                                        {formik.isSubmitting ? <Spinner animation="border" size="sm" className="me-2" /> : null}
                                        {formik.isSubmitting ? 'Procesando...' : 'Crear mi cuenta'}
                                    </Button>

                                    <div className="text-center mt-3">
                                        <span className="text-muted">¿Ya eres cliente? </span>
                                        <Link to="/login" style={{ color: '#3b82f6', fontWeight: '500', textDecoration: 'none' }}>
                                            Inicia sesión aquí
                                        </Link>
                                    </div>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default RegisterPage;
