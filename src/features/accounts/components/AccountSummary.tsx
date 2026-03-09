import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { type AccountSummaryProps } from '../interfaces/account.interface';

/** Muestra la tarjeta principal con el saldo disponible y el número de cuenta **/
const AccountSummary: React.FC<AccountSummaryProps> = ({
    balance,
    accountNumber = '****-****-****-4589',
    currency = 'USD',
    status = 'Active'
}) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
    };

    return (
        <Card className="shadow-sm border-0 rounded-3 h-100 text-white" style={{ backgroundColor: '#3b82f6' }}>
            <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-4">
                    <div>
                        <div className="d-flex align-items-center mb-1">
                            <h6 className="opacity-75 mb-0 me-2">Cuenta Corriente</h6>
                            <Badge bg={status === 'Active' ? 'success' : 'warning'} className="text-capitalize" style={{ fontSize: '0.7rem' }}>
                                {status}
                            </Badge>
                        </div>
                        <div className="fs-5 font-monospace">{accountNumber}</div>
                    </div>
                    <i className="bi bi-wallet2 fs-3 opacity-75"></i>
                </div>

                <div className="mt-4 pt-2">
                    <h6 className="opacity-75 mb-1">Saldo Disponible</h6>
                    <h2 className="fw-bold mb-0 display-6">{formatCurrency(balance)}</h2>
                </div>
            </Card.Body>
        </Card>
    );
};

export default AccountSummary;
