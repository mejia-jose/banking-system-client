import { useState, useEffect } from 'react';
import { getAccountDetails } from '../services/account.service';
import type { AccountSummary, Transaction } from '../interfaces/account.interface';

/** Hook para gestionar la carga unificada del dashboard (balance y transacciones) **/
export const useDashboard = () => {
    const [summary, setSummary] = useState<AccountSummary | null>(null);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchDashboardData = async () => {
        setIsLoading(true);
        setError(null);
        
        try {
            /** Hacemos una única llamada al endpoint unificado **/
            const response = await getAccountDetails();

            /** Extraemos balance/info y las transacciones desde el objeto anidado 'details' **/
            const { recentTransactions, ...accountInfo } = response.data.details;
            
            setSummary(accountInfo);
            setTransactions(recentTransactions || []);
            
        } catch (err: any) {
             setError(err.message || 'Error cargando la información de la cuenta.');
        } finally {
            setIsLoading(false);
        }
    };

    /** Carga los datos automáticamente al montar el hook (cuando se abre el Dashboard) **/
    useEffect(() => {
        fetchDashboardData();
    }, []);

    return { 
        summary, 
        transactions, 
        isLoading, 
        error, 
        /** Permite refrescar los datos manualmente tras un depósito/transferencia **/
        refreshDashboard: fetchDashboardData 
    };
};
