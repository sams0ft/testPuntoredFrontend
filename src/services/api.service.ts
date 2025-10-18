import axios from 'axios'; 
import type { AxiosInstance } from 'axios';
import type { 
  AuthCredentials, 
  AuthResponse, 
  SuppliersResponse, 
  BuyRequest, 
  BuyResponse 
} from '../types';

const BASE_URL = 'https://services.preprodcxr.co/puntored/api/v1';

class ApiService {
  private api: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.api.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });
  }

  setToken(token: string) {
    this.token = token;
  }

  clearToken() {
    this.token = null;
  }

  async login(credentials: AuthCredentials): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth', credentials);
    return response.data;
  }

  async getSuppliers(pointOfSale: string): Promise<SuppliersResponse> {
    const response = await this.api.post<SuppliersResponse>(
      '/recharge/find-suppliers',
      { pointOfSale }
    );
    return response.data;
  }

  async buyRecharge(request: BuyRequest): Promise<BuyResponse> {
    const response = await this.api.post<BuyResponse>(
      '/recharge/buy',
      request
    );
    return response.data;
  }
}

export const apiService = new ApiService();
