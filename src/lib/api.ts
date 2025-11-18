import { Account, Organization, Warehouse, PriceType, Product, Client, OrderPayload } from "@/types/tablecrm";

const BASE_URL = "https://app.tablecrm.com/api/v1";

export class TableCRMApi {
  private token: string;

  constructor(token: string) {
    this.token = token;
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${BASE_URL}${endpoint}?token=${this.token}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    return response.json();
  }

  async searchClient(phone: string): Promise<Client[]> {
    return this.request<Client[]>(`/clients?phone=${phone}`);
  }

  async getAccounts(): Promise<Account[]> {
    return this.request<Account[]>("/accounts");
  }

  async getOrganizations(): Promise<Organization[]> {
    return this.request<Organization[]>("/organizations");
  }

  async getWarehouses(): Promise<Warehouse[]> {
    return this.request<Warehouse[]>("/warehouses");
  }

  async getPriceTypes(): Promise<PriceType[]> {
    return this.request<PriceType[]>("/price_types");
  }

  async getProducts(search?: string): Promise<Product[]> {
    const endpoint = search ? `/products?search=${search}` : "/products";
    return this.request<Product[]>(endpoint);
  }

  async createOrder(payload: OrderPayload): Promise<any> {
    return this.request("/docs_sales/", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }
}
