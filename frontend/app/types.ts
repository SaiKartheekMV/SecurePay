export interface RiskFactor {
  feature: string;
  impact: number;
  direction: string;
}

export interface TransactionResponse {
  id: string;
  transaction_id: string;
  user_id: string;
  amount: number;
  txn_type: string;
  merchant?: string | null;
  location?: string | null;
  risk_score: number;
  risk_tier: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  is_fraud: boolean;
  is_confirmed_fraud?: boolean | null;
  ml_score: number;
  rule_score_boost: number;
  rules_fired: string[];
  sub_scores: Record<string, number>;
  top_risk_factors: RiskFactor[];
  status: string;
  hour: number;
  transaction_time: string;
  created_at: string;
  balance_before?: number | null;
  balance_after?: number | null;
  dest_balance_before?: number | null;
  dest_balance_after?: number | null;
}

export interface TransactionListResponse {
  total: number;
  page: number;
  page_size: number;
  transactions: TransactionResponse[];
}

export interface DashboardStats {
  total_transactions_today: number;
  fraud_detected_today: number;
  fraud_rate_today: number;
  total_alerts_open: number;
  critical_alerts: number;
  avg_risk_score: number;
  total_amount_at_risk: number;
  model_auc_roc: number;
  model_f1_score: number;
}

export interface FraudTrendPoint {
  timestamp: string;
  total: number;
  fraud: number;
  fraud_rate: number;
}

export interface RiskDistribution {
  LOW: number;
  MEDIUM: number;
  HIGH: number;
  CRITICAL: number;
}

export interface AlertRecord {
  id: string;
  alert_id: string;
  transaction_id: string;
  user_id: string;
  alert_type: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  risk_score: number;
  message: string;
  rules_fired: string[];
  top_risk_factors: RiskFactor[];
  status: "OPEN" | "ACKNOWLEDGED" | "RESOLVED" | "DISMISSED";
  email_sent: boolean;
  created_at: string;
  updated_at: string;
}

export interface RecentAlert {
  alert_id: string;
  transaction_id: string;
  user_id: string;
  severity: string;
  risk_score: number;
  message: string;
  created_at: string;
}

export interface AnalyticsDashboard {
  stats: DashboardStats;
  fraud_trend: FraudTrendPoint[];
  risk_distribution: RiskDistribution;
  top_risk_factors: RiskFactor[];
  recent_alerts: RecentAlert[];
}

export interface HealthResponse {
  status: string;
  service?: string;
  ai_engine?: string;
  model_loaded?: boolean;
}
