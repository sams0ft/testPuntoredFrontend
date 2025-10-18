export interface AuthCredentials {
  username: string;
  password: string;
  commerce: number;
}

export interface AuthResponse {
  state: boolean;
  message: string;
  code: string;
  data: {
    token: string;
    type: string;
    expiration: string;
  };
}

export interface Supplier {
  supplierCode: string;
  supplierDescription: string;
  supplierLogo: string;
}

export interface SuppliersResponse {
  state: boolean;
  message: string;
  code: string;
  data: {
    suppliers: Supplier[];
  };
}

export interface BuyRequest {
  pointOfSale: number;
  terminal: string;
  transactionalPassword: string;
  number: string;
  amount: number;
  trace: string;
  productCode: string;
  Ciudad: string;
  Latitud: string;
  Longitud: string;
}

export interface BuyResponse {
  state: boolean;
  message: string;
  code: string;
  data: {
    date: string;
    message: string;
    transactionId: number;
    authorizationCode: string;
    trace: string;
    ticket: {
      header: string;
      title: string;
      body: Record<string, string>;
      footer: string;
      logo: string;
    };
  };
}

export interface Transaction {
  id: string;
  date: string;
  phoneNumber: string;
  supplier: string;
  supplierCode: string;
  amount: number;
  authorizationCode: string;
  status: 'success' | 'failed';
  trace: string;
}
