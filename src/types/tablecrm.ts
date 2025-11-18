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

export interface OrderGood {
  price_type: number | null;
  price: number;
  quantity: number;
  unit: number | null;
  unit_name: string | null;
  tax: number | null;
  discount: number;
  sum_discounted: number;
  status: string | null;
  nomenclature: string | number;
  nomenclature_name: string;
}

export interface SalesDocument {
  id?: number;
  number?: string;
  dated: number;
  operation: string;
  tags?: string;
  docs_sales?: number | null;
  nomenclature_count: number;
  paid_doc: number;
  paid_rubles: number;
  paid_loyality: number;
  status: boolean;
  doc_discount: number;
  comment?: string | null;
  client?: number | null;
  contragent?: number | null;
  contragent_segments?: number[];
  contragent_name?: string | null;
  contract?: number | null;
  organization: number;
  warehouse: number | null;
  autorepeat?: number | null;
  settings?: any;
  sum: number;
  tax_included?: boolean | null;
  tax_active?: boolean | null;
  sales_manager?: number;
  goods: OrderGood[];
  delivery_info?: any | null;
  updated_at?: number;
  created_at?: number;
  has_contragent?: boolean;
  has_loyality_card?: boolean;
  color_status?: string;
  priority?: number | null;
  order_status?: string;
  assigned_picker?: number | null;
  assigned_courier?: number | null;
  picker_started_at?: string | null;
  picker_finished_at?: string | null;
  courier_picked_at?: string | null;
  courier_delivered_at?: string | null;
}

export interface SalesDocumentPayload {
  result: SalesDocument[];
}

// Упрощенный тип для создания документа (без полей, генерируемых сервером)
export type CreateSalesDocumentPayload = {
  result: Array<Partial<SalesDocument> & {
    dated: number;
    operation: string;
    status: boolean;
    organization: number;
    warehouse: number | null;
    sum: number;
    goods: Array<Partial<OrderGood> & {
      price: number;
      quantity: number;
      nomenclature: number | string;
      nomenclature_name: string;
    }>;
  }>;
};
