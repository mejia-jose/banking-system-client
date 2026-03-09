import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { type QuickActionsProps } from '../interfaces/account.interface';

/** Contiene los botones de acceso directo para abrir los modales de depósitos o transferencias **/
const QuickActions: React.FC<QuickActionsProps> = ({ onDepositClick, onTransferClick }) => {
    return (
        <Card className="shadow-sm border-0 rounded-3 h-100">
            <Card.Body className="p-4 d-flex flex-column justify-content-center">
                <h5 className="fw-bold mb-4" style={{ color: '#3b82f6' }}>Operaciones</h5>

                <Button
                    variant="outline-primary"
                    className="mb-3 w-100 d-flex align-items-center justify-content-start p-2"
                    onClick={onDepositClick}
                >
                    <i className="bi bi-arrow-down-circle fs-4 me-3 ms-2"></i>
                    <span className="fw-semibold">Registrar Depósito</span>
                </Button>

                <Button
                    variant="outline-secondary"
                    className="w-100 d-flex align-items-center justify-content-start p-2"
                    onClick={onTransferClick}
                >
                    <i className="bi bi-send fs-4 me-3 ms-2 text-dark"></i>
                    <span className="fw-semibold text-dark">Realizar Transferencia</span>
                </Button>
            </Card.Body>
        </Card>
    );
};

export default QuickActions;
