import axios from "axios";

import { APP_CONFIG } from "../config";
import type {
  AlertRecord,
  AnalyticsDashboard,
  HealthResponse,
  TransactionListResponse,
  TransactionResponse,
} from "../types";

const api = axios.create({
  baseURL: APP_CONFIG.API_BASE_URL,
  timeout: APP_CONFIG.API_TIMEOUT,
});

export interface TransactionCreatePayload {
  transaction_id: string;
  user_id: string;
  amount: number;
  txn_type?: string;
  merchant?: string;
  location?: string;
  device_id?: string;
  balance_before?: number;
  balance_after?: number;
  dest_id?: string;
  dest_balance_before?: number;
  dest_balance_after?: number;
  hour?: number;
  pca_features?: Record<string, number>;
}

export interface AlertStatusUpdate {
  status: "ACKNOWLEDGED" | "RESOLVED" | "DISMISSED";
  actor: string;
  resolution_notes?: string;
}

export const getBackendHealth = () => api.get<HealthResponse>("/health");

export const getTransactions = (page = 1, pageSize = 20) =>
  api.get<TransactionListResponse>("/transactions/", {
    params: { page, page_size: pageSize },
  });

export const getTransaction = (id: string) =>
  api.get<TransactionResponse>(`/transactions/${id}`);

export const createTransaction = (data: TransactionCreatePayload) =>
  api.post<TransactionResponse>("/transactions/", data);

export const getAlerts = () => api.get<AlertRecord[]>("/alerts/");

export const getAlert = (id: string) => api.get<AlertRecord>(`/alerts/${id}`);

export const updateAlertStatus = (id: string, payload: AlertStatusUpdate) =>
  api.patch<AlertRecord>(`/alerts/${id}`, payload);

export const getDashboard = () =>
  api.get<AnalyticsDashboard>("/analytics/dashboard");
