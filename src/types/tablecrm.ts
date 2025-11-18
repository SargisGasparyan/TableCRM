export interface Account {
  id: number;
  name: string;
  type?: string;
}

export interface Organization {
  id: number;
  name: string;
  inn?: string;
}

export interface Warehouse {
  id: number;
  name: string;
  address?: string;
}

export interface PriceType {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  article?: string;
  price: number;
  quantity?: number;
  unit?: string;
  total?: number;
}

export interface Client {
  id: number;
  phone: string;
  name?: string;
  email?: string;
}

export interface OrderPayload {
  account_id: number;
  organization_id: number;
  warehouse_id: number;
  price_type_id: number;
  client_id?: number;
  client_phone?: string;
  items: {
    product_id: number;
    quantity: number;
    price: number;
    total: number;
  }[];
  total_amount: number;
  post?: boolean;
}
