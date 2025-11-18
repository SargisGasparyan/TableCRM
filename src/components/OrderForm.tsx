import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClientSearch } from "./ClientSearch";
import { SelectField } from "./SelectField";
import { ProductSelector } from "./ProductSelector";
import {
  Client,
  Product,
  SalesDocumentPayload,
  SalesDocument,
} from "@/types/tablecrm";
import { toast } from "sonner";
import { ShoppingCart, Send, CheckCircle2 } from "lucide-react";
import { TableCRMApi } from "@/lib/api";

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
    if (!organizationId) {
      toast.error("Выберите организацию");
      return;
    }

    if (products.length === 0) {
      toast.error("Добавьте хотя бы один товар");
      return;
    }

    setIsSubmitting(true);

    try {
      const api = new TableCRMApi(token);
      const now = Math.floor(Date.now() / 1000);
      const totalSum = products.reduce(
        (sum, p) => sum + (p.total || p.price * (p.quantity || 1)),
        0
      );

      // Создаем минимальный payload для создания заказа
      // Отправляем только обязательные поля, остальное генерируется сервером
      const order: Record<string, unknown> = {
        operation: "Заказ",
        status: post, // true для "Создать и провести", false для "Создать продажи"
        organization: parseInt(organizationId),
        token: token, // Добавляем токен в payload на случай, если API требует его в теле запроса
        goods: products.map((p) => {
          const good: Record<string, unknown> = {
            price: p.price,
            quantity: p.quantity || 1,
            nomenclature: p.id.toString(), // API принимает строку или число
            nomenclature_name: p.name,
            unit: 116, // Default unit ID
            unit_name: p.unit || "шт",
          };
          if (priceTypeId) {
            good.price_type = parseInt(priceTypeId);
          }
          return good;
        }),
      };

      // Добавляем склад, если выбран
      if (warehouseId) {
        order.warehouse = parseInt(warehouseId);
      }

      // Добавляем контрагента, если выбран
      if (client?.id) {
        order.contragent = client.id;
        if (client.name) {
          order.contragent_name = client.name;
        }
      }

      // Добавляем дату (опционально, может быть null)
      order.dated = now;

      // API ожидает массив документов напрямую, а не объект с result
      const payload: unknown[] = [order];

      console.log("Sending payload:", JSON.stringify(payload, null, 2));
      await api.createSalesDocument(payload);

      toast.success(post ? "Заказ создан и проведен!" : "Заказ создан!", {
        description: `Сумма заказа: ${totalSum} ₽`,
      });

      // Reset form
      setClient(null);
      setAccountId("");
      setOrganizationId("");
      setWarehouseId("");
      setPriceTypeId("");
      setProducts([]);
    } catch (error) {
      console.error("Error creating order:", error);
      let errorMessage = "Ошибка при создании заказа";

      if (error instanceof Error) {
        try {
          const errorData = JSON.parse(error.message);
          if (errorData.detail) {
            if (typeof errorData.detail === "string") {
              errorMessage = errorData.detail;
            } else if (
              Array.isArray(errorData.detail) &&
              errorData.detail.length > 0
            ) {
              errorMessage = errorData.detail[0].msg || errorMessage;
            }
          }
        } catch {
          // Если не JSON, проверяем статус код
          if (
            error.message.includes("403") ||
            error.message.includes("Forbidden")
          ) {
            errorMessage = "Доступ запрещен. Проверьте токен и права доступа.";
          } else if (error.message.includes("422")) {
            errorMessage =
              "Ошибка валидации данных. Проверьте заполненные поля.";
          } else if (
            error.message.includes("401") ||
            error.message.includes("Unauthorized")
          ) {
            errorMessage = "Неверный токен авторизации.";
          } else {
            errorMessage = error.message;
          }
        }
      }

      toast.error("Ошибка при создании заказа", {
        description:
          errorMessage.length > 150
            ? errorMessage.substring(0, 150) + "..."
            : errorMessage,
      });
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
            <ClientSearch onClientSelect={setClient} selectedClient={client} />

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
              placeholder="Выберите склад (необязательно)"
              value={warehouseId}
              onValueChange={setWarehouseId}
              options={warehouses}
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
              Создать продажи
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
