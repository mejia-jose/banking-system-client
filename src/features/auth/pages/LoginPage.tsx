import React from 'react';
import { Container, Row, Col, Card, Form, Button, InputGroup, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useLogin } from '../hooks/useLogin';

/** Renderiza la vista de inicio de sesión gestionando el estado y la petición usando el hook useLogin con Formik **/
const LoginPage: React.FC = () => {
    const { formik } = useLogin();

    return (
        <div className="bg-light min-vh-100 d-flex align-items-center">
            <Container>
                <Row className="justify-content-center">
                    <Col md={8} lg={5}>
                        <div className="text-center mb-4">
                            <h2 className="fw-bold" style={{ color: '#3b82f6' }}>
                                <i className="bi bi-bank2 me-2"></i>
                                Banco Caribe Central
                            </h2>
                            <p className="text-muted">Banca Virtual Personal</p>
                        </div>

                        <Card className="shadow-sm border-0 rounded-3">
                            <Card.Body className="p-4 p-md-5">
                                <h4 className="text-center mb-4 fw-bold">Iniciar Sesión</h4>

                                <Form onSubmit={formik.handleSubmit}>
                                    <Form.Group className="mb-3">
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
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label>Contraseña</Form.Label>
                                        <InputGroup className="has-validation">
                                            <InputGroup.Text className={`bg-white text-muted ${formik.touched.password && formik.errors.password ? 'border-danger' : ''}`}>
                                                <i className="bi bi-lock"></i>
                                            </InputGroup.Text>
                                            <Form.Control
                                                type="password"
                                                name="password"
                                                placeholder="Ingresa tu contraseña"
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
                                    </Form.Group>

                                    <Button
                                        type="submit"
                                        disabled={formik.isSubmitting}
                                        className="w-100 mb-4 py-2 fw-bold d-flex justify-content-center align-items-center"
                                        style={{ backgroundColor: '#3b82f6', borderColor: '#3b82f6' }}
                                    >
                                        {formik.isSubmitting ? <Spinner animation="border" size="sm" className="me-2" /> : null}
                                        {formik.isSubmitting ? 'Ingresando...' : 'Ingresar a mi cuenta'}
                                    </Button>

                                    <div className="text-center mt-3">
                                        <span className="text-muted">¿No tienes cuenta? </span>
                                        <Link to="/register" style={{ color: '#3b82f6', fontWeight: '500', textDecoration: 'none' }}>
                                            Regístrate aquí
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

export default LoginPage;
