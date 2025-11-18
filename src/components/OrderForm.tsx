import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClientSearch } from "./ClientSearch";
import { SelectField } from "./SelectField";
import { ProductSelector } from "./ProductSelector";
import { Client, Product } from "@/types/tablecrm";
import { toast } from "sonner";
import { ShoppingCart, Send, CheckCircle2 } from "lucide-react";

interface OrderFormProps {
  token: string;
}

export function OrderForm({ token }: OrderFormProps) {
  const [client, setClient] = useState<Client | null>(null);
  const [accountId, setAccountId] = useState("");
  const [organizationId, setOrganizationId] = useState("");
  const [warehouseId, setWarehouseId] = useState("");
  const [priceTypeId, setPriceTypeId] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock data
  const accounts = [
    { id: 1, name: "Счет 1" },
    { id: 2, name: "Счет 2" },
  ];

  const organizations = [
    { id: 1, name: "Организация 1" },
    { id: 2, name: "Организация 2" },
  ];

  const warehouses = [
    { id: 1, name: "Склад 1" },
    { id: 2, name: "Склад 2" },
  ];

  const priceTypes = [
    { id: 1, name: "Розничная" },
    { id: 2, name: "Оптовая" },
  ];

  const handleSubmit = async (post: boolean = false) => {
    if (!accountId || !organizationId || !warehouseId || !priceTypeId) {
      toast.error("Заполните все обязательные поля");
      return;
    }

    if (products.length === 0) {
      toast.error("Добавьте хотя бы один товар");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        account_id: parseInt(accountId),
        organization_id: parseInt(organizationId),
        warehouse_id: parseInt(warehouseId),
        price_type_id: parseInt(priceTypeId),
        client_id: client?.id,
        client_phone: client?.phone,
        items: products.map(p => ({
          product_id: p.id,
          quantity: p.quantity || 1,
          price: p.price,
          total: p.total || p.price,
        })),
        total_amount: products.reduce((sum, p) => sum + (p.total || 0), 0),
        post,
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log("Order payload:", payload);
      
      toast.success(
        post ? "Заказ создан и проведен!" : "Заказ создан!",
        {
          description: `Сумма заказа: ${payload.total_amount} ₽`
        }
      );

      // Reset form
      setClient(null);
      setAccountId("");
      setOrganizationId("");
      setWarehouseId("");
      setPriceTypeId("");
      setProducts([]);
    } catch (error) {
      toast.error("Ошибка при создании заказа");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-4 pb-24">
      <div className="max-w-2xl mx-auto space-y-4">
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-primary text-primary-foreground rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Создание заказа
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <ClientSearch
              onClientSelect={setClient}
              selectedClient={client}
            />

            <SelectField
              label="Счет"
              placeholder="Выберите счет"
              value={accountId}
              onValueChange={setAccountId}
              options={accounts}
              required
            />

            <SelectField
              label="Организация"
              placeholder="Выберите организацию"
              value={organizationId}
              onValueChange={setOrganizationId}
              options={organizations}
              required
            />

            <SelectField
              label="Склад"
              placeholder="Выберите склад"
              value={warehouseId}
              onValueChange={setWarehouseId}
              options={warehouses}
              required
            />

            <SelectField
              label="Тип цены"
              placeholder="Выберите тип цены"
              value={priceTypeId}
              onValueChange={setPriceTypeId}
              options={priceTypes}
              required
            />

            <ProductSelector
              products={products}
              onProductsChange={setProducts}
            />
          </CardContent>
        </Card>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border shadow-lg">
          <div className="max-w-2xl mx-auto flex gap-3">
            <Button
              onClick={() => handleSubmit(false)}
              disabled={isSubmitting}
              variant="secondary"
              className="flex-1"
            >
              <Send className="h-4 w-4 mr-2" />
              Создать
            </Button>
            <Button
              onClick={() => handleSubmit(true)}
              disabled={isSubmitting}
              className="flex-1 bg-success hover:bg-success/90"
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Создать и провести
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
