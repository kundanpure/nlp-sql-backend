import axios, { AxiosInstance } from 'axios';
import { QueryRequest, QueryResponse, HealthResponse } from '../types/api';

class APIService {
  private client: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string = 'http://127.0.0.1:8000') {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 180000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  setBaseURL(url: string) {
    this.baseURL = url;
    this.client.defaults.baseURL = url;
  }

  async checkHealth(): Promise<HealthResponse> {
    const response = await this.client.get<HealthResponse>('/health');
    return response.data;
  }

  async processQuery(request: QueryRequest): Promise<QueryResponse> {
    const response = await this.client.post<QueryResponse>('/process-query', request);
    return response.data;
  }

  async warmup(): Promise<{ status: string }> {
    const response = await this.client.post('/warmup');
    return response.data;
  }

  async refreshMetadata(): Promise<{ status: string; refreshed: boolean }> {
    const response = await this.client.post('/refresh-metadata');
    return response.data;
  }
}

export default APIService;