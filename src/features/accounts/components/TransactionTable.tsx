import React, { useState } from 'react';
import { Card, Table, Form, InputGroup } from 'react-bootstrap';
import { type TransactionTableProps, type Transaction } from '../interfaces/account.interface';

/** Renderiza una tabla interactiva (DataTable) con búsqueda, ordenamiento y manejo de estados vacíos **/
const TransactionTable: React.FC<TransactionTableProps> = ({ transactions, currency }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: keyof Transaction | 'none', direction: 'asc' | 'desc' }>({
        key: 'none',
        direction: 'desc'
    });

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
    };

    const formatDate = (dateString: string) => {
        try {
            return new Date(dateString).toLocaleString('es-ES', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch (e) {
            return dateString;
        }
    };

    const handleSort = (key: keyof Transaction) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (key: keyof Transaction) => {
        if (sortConfig.key !== key) return <i className="bi bi-arrow-down-up ms-1 opacity-50 small"></i>;
        return sortConfig.direction === 'asc'
            ? <i className="bi bi-sort-up ms-1 text-primary"></i>
            : <i className="bi bi-sort-down ms-1 text-primary"></i>;
    };

    /** 1. Filtrado por búsqueda con protección contra nulos (Defensivo) **/
    let processedTransactions = transactions.filter(txn => {
        const description = txn.description?.toLowerCase() ?? '';
        const id = txn.id?.toLowerCase() ?? '';
        const type = txn.type?.toLowerCase() ?? '';
        const search = searchTerm.toLowerCase();

        return description.includes(search) || id.includes(search) || type.includes(search);
    });

    /** 2. Aplicación de ordenamiento con protección contra nulos **/
    if (sortConfig.key !== 'none') {
        const { key, direction } = sortConfig;
        processedTransactions = [...processedTransactions].sort((a, b) => {
            const aRaw = a[key as keyof Transaction];
            const bRaw = b[key as keyof Transaction];

            /** Normalizamos valores para comparación segura **/
            const aValue = aRaw !== null && aRaw !== undefined ? aRaw : '';
            const bValue = bRaw !== null && bRaw !== undefined ? bRaw : '';

            if (aValue < bValue) return direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return direction === 'asc' ? 1 : -1;
            return 0;
        });
    }

    return (
        <Card className="shadow-sm border-0 rounded-3">
            <Card.Body className="p-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
                    <h5 className="fw-bold mb-3 mb-md-0" style={{ color: '#3b82f6' }}>Movimientos Recientes</h5>
                    <div style={{ maxWidth: '300px', width: '100%' }}>
                        <InputGroup size="sm">
                            <InputGroup.Text className="bg-white border-end-0">
                                <i className="bi bi-search text-muted"></i>
                            </InputGroup.Text>
                            <Form.Control
                                placeholder="Buscar movimientos..."
                                className="border-start-0 ps-0"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </InputGroup>
                    </div>
                </div>

                <div className="table-responsive">
                    <Table hover className="align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th onClick={() => handleSort('id')} style={{ cursor: 'pointer' }}>ID {getSortIcon('id')}</th>
                                <th onClick={() => handleSort('createdAt')} style={{ cursor: 'pointer' }}>Fecha {getSortIcon('createdAt')}</th>
                                <th onClick={() => handleSort('type')} style={{ cursor: 'pointer' }}>Tipo {getSortIcon('type')}</th>
                                <th onClick={() => handleSort('description')} style={{ cursor: 'pointer' }}>Descripción {getSortIcon('description')}</th>
                                <th onClick={() => handleSort('amount')} style={{ cursor: 'pointer', textAlign: 'right' }}>Monto {getSortIcon('amount')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {processedTransactions.length > 0 ? (
                                processedTransactions.map((txn) => {
                                    let typeLabel = txn.type;
                                    let typeIcon = 'bi-record-circle text-primary';

                                    switch (txn.type.toLowerCase()) {
                                        case 'deposit':
                                            typeLabel = 'Depósito';
                                            typeIcon = 'bi-arrow-down-circle text-success';
                                            break;
                                        case 'withdrawal':
                                            typeLabel = 'Retiro';
                                            typeIcon = 'bi-arrow-up-circle text-danger';
                                            break;
                                        case 'transfer':
                                        case 'transfer_in':
                                        case 'transfer_out':
                                            typeLabel = 'Transferencia';
                                            typeIcon = 'bi-send text-info';
                                            break;
                                    }

                                    return (
                                        <tr key={txn.id}>
                                            <td className="text-secondary font-monospace" style={{ fontSize: '0.85rem' }}>
                                                {txn.id.substring(0, 8)}...
                                            </td>
                                            <td className="text-secondary">{formatDate(txn.createdAt)}</td>
                                            <td>
                                                <i className={`bi ${typeIcon} me-2`}></i>
                                                {typeLabel}
                                            </td>
                                            <td className="fw-medium text-dark">{txn.description || 'Sin descripción'}</td>
                                            <td className={`text-end fw-bold ${txn.isCredit ? 'text-success' : 'text-danger'}`}>
                                                {txn.isCredit ? '+' : '-'}{formatCurrency(txn.amount)}
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan={5} className="text-center py-5 text-muted">
                                        <i className="bi bi-info-circle fs-3 d-block mb-2"></i>
                                        {searchTerm
                                            ? 'No se encontraron movimientos para tu búsqueda.'
                                            : 'No hay movimientos registrados en esta cuenta.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </div>
            </Card.Body>
        </Card>
    );
};

export default TransactionTable;
