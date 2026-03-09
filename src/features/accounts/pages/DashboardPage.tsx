import React, { useState } from 'react';
import { Container, Row, Col, Button, Spinner, Alert } from 'react-bootstrap';
import Header from '../../share/Layout/Header';

import AccountSummary from '../components/AccountSummary';
import QuickActions from '../components/QuickActions';
import TransactionTable from '../components/TransactionTable';
import DepositModal from '../components/DepositModal';
import TransferModal from '../components/TransferModal';

import { useAuthStore } from '../../../store/auth.store';
import { showInfoToast } from '../../share/utils/alert.util';
import { useDashboard } from '../hooks/useDashboard';

/** Vista principal (Dashboard) conectada a la API mediante useDashboard **/
const DashboardPage: React.FC = () => {
    const [showDeposit, setShowDeposit] = useState(false);
    const [showTransfer, setShowTransfer] = useState(false);

    const { user, setLogout } = useAuthStore();

    /** Obtenemos todos los datos dinámicos desde nuestro Hook **/
    const { summary, transactions, isLoading, error, refreshDashboard } = useDashboard();

    const handleLogout = () => {
        setLogout();
        showInfoToast('Sesión finalizada correctamente');
    };

    const userName = user?.fullName || 'Usuario';

    /** Manejamos el estado global de carga de la página **/
    if (isLoading) {
        return (
            <div className="bg-light min-vh-100 d-flex flex-column justify-content-center align-items-center">
                <Spinner animation="border" variant="primary" style={{ width: '4rem', height: '4rem' }} />
                <h5 className="mt-3 text-muted">Cargando tu información financiera...</h5>
            </div>
        );
    }

    return (
        <div className="bg-light min-vh-100 pb-5">
            <Header text="Banco Caribe Central - Banca Virtual" />

            <Container className="mt-4">
                <Row className="mb-4 align-items-center">
                    <Col>
                        <h3 className="fw-bold mb-0" style={{ color: '#3b82f6' }}>Hola, {userName}</h3>
                        <p className="text-secondary mb-0">Bienvenido a tu resumen financiero.</p>
                    </Col>
                    <Col xs="auto">
                        <Button variant="outline-danger" onClick={handleLogout} className="d-flex align-items-center">
                            <i className="bi bi-box-arrow-right me-2"></i> Cerrar Sesión
                        </Button>
                    </Col>
                </Row>

                {error && (
                    <Alert variant="danger" className="mb-4">
                        <i className="bi bi-exclamation-triangle-fill me-2"></i>
                        {error}
                        <Button variant="link" size="sm" onClick={refreshDashboard} className="ms-3 p-0 text-danger fw-bold">Reintentar</Button>
                    </Alert>
                )}

                <Row className="mb-4">
                    <Col lg={8} className="mb-4 mb-lg-0">
                        {summary ? (
                            <AccountSummary
                                accountNumber={summary.accountNumber}
                                balance={summary.balance}
                                currency={summary.currency}
                                status={summary.status}
                            />
                        ) : (
                            <Alert variant="warning">No se pudo cargar el resumen de tu cuenta.</Alert>
                        )}
                    </Col>

                    <Col lg={4}>
                        <QuickActions
                            onDepositClick={() => setShowDeposit(true)}
                            onTransferClick={() => setShowTransfer(true)}
                        />
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <TransactionTable
                            transactions={transactions}
                            currency={summary?.currency || 'USD'}
                        />
                    </Col>
                </Row>
            </Container>

            <DepositModal
                show={showDeposit}
                onHide={() => setShowDeposit(false)}
                accountNumber={summary?.accountNumber || ''}
                onSuccess={refreshDashboard}
            />

            <TransferModal
                show={showTransfer}
                onHide={() => setShowTransfer(false)}
                balance={summary?.balance || 0}
                currency={summary?.currency || 'USD'}
                sourceAccountNumber={summary?.accountNumber || ''}
                onSuccess={refreshDashboard}
            />
        </div>
    );
};

export default DashboardPage;
