import axiosInstance from '../../../config/axios.config';
import { API_ENDPOINTS } from '../../../config/api.config';
import type { AccountDetailsResponse, DepositRequest, DepositResponse, TransferRequest, TransferResponse } from '../interfaces/account.interface';

/** Obtiene toda la información de la cuenta (balance, número y transacciones) en una sola llamada **/
export const getAccountDetails = async (): Promise<AccountDetailsResponse> => {
  const response = await axiosInstance.get<AccountDetailsResponse>(API_ENDPOINTS.ACCOUNTS.GET_DETAILS);
  return response.data;
};

/** Registra un nuevo depósito en la cuenta del usuario **/
export const registerDeposit = async (data: DepositRequest): Promise<DepositResponse> => {
  const response = await axiosInstance.post<DepositResponse>(API_ENDPOINTS.ACCOUNTS.DEPOSIT, data);
  return response.data;
};

/** Registra una transferencia a otra cuenta **/
export const registerTransfer = async (data: TransferRequest): Promise<TransferResponse> => {
  const response = await axiosInstance.post<TransferResponse>(API_ENDPOINTS.ACCOUNTS.TRANSFER, data);
  return response.data;
};
