/** Interface para el resumen de cuenta (balance actual) **/
export interface AccountSummary {
  balance: number;
  accountNumber?: string;
  currency?: string;
  status?: string;
}

/** Interface de una transacción individual **/
export interface Transaction {
  id: string;
  createdAt: string; /** Antes era date **/
  description?: string;
  amount: number;
  previousBalance?: number;
  newBalance?: number;
  type: string; /** Deposit, Withdrawal, etc (Viene capitalizado) **/
  status?: string;
  isCredit: boolean;
}

/** Estructura unificada que viene dentro del objeto 'details' del backend **/
export interface AccountDetails extends AccountSummary {
  recentTransactions: Transaction[];
}

/** Respuesta de la API para el endpoint unificado de detalles con nesting de 'details' **/
export interface AccountDetailsResponse {
  message: string;
  data: {
    details: AccountDetails;
  };
}

/** Estructura de la petición para realizar un depósito **/
export interface DepositRequest {
  AccountNumber: string;
  amount: number;
  description?: string;
}

/** Respuesta de la API tras un depósito exitoso **/
export interface DepositResponse {
  message: string;
  data: {
    transactionId: string;
    newBalance: number;
  };
}

/** Estructura de la petición para realizar una transferencia **/
export interface TransferRequest {
  SourceAccountNumber: string;
  DestinationAccountNumber: string;
  amount: number;
  description?: string;
}

/** Respuesta de la API tras una transferencia exitosa **/
export interface TransferResponse {
  message: string;
  data: {
    transactionId: string;
    newBalance: number;
  };
}

/** Propiedades para el componente AccountSummary **/
export interface AccountSummaryProps {
  balance: number;
  accountNumber?: string;
  currency?: string;
  status?: string;
}

/** Propiedades para el componente TransactionTable **/
export interface TransactionTableProps {
  transactions: Transaction[];
  currency: string;
}

/** Propiedades para el componente QuickActions **/
export interface QuickActionsProps {
  onDepositClick: () => void;
  onTransferClick: () => void;
}

/** Propiedades para el componente DepositModal **/
export interface DepositModalProps {
  show: boolean;
  onHide: () => void;
  accountNumber: string; // Cuenta a la que se le hará el depósito
  onSuccess?: () => void; // Para refrescar el dashboard tras el depósito
}

/** Propiedades para el componente TransferModal **/
export interface TransferModalProps {
  show: boolean;
  onHide: () => void;
  balance: number;
  currency: string;
  sourceAccountNumber: string;
  onSuccess?: () => void;
}
