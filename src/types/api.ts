export interface QueryRequest {
  query: string;
  customer_id?: string;
}

export interface QueryResponse {
  message: string;
  tables_inspected: string[];  // Backend sends array of table names
  sql_query: string;
  reasoning: string;
  results: Array<Record<string, any>>;  // Backend sends JSON array, not CSV
}

export interface HealthResponse {
  status: string;
  timestamp: string;
  initialized: boolean;
}