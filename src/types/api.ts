export interface QueryRequest {
  query: string;
  customer_id?: string;
}

export interface QueryResponse {
  message?: string;
  answer?: string;
  tables?: string[];
  tables_inspected?: string[][];
  sql_query?: string;
  csv?: string;
  csv_result?: string;
  reasoning?: string;
}

export interface HealthResponse {
  status: string;
  timestamp: string;
  initialized: boolean;
}