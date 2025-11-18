import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Plus, Trash2, Package } from "lucide-react";
import { Product } from "@/types/tablecrm";
import { toast } from "sonner";

interface ProductSelectorProps {
  products: Product[];
  onProductsChange: (products: Product[]) => void;
}

export function ProductSelector({ products, onProductsChange }: ProductSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Mock products for demo
  const mockProducts: Product[] = [
    { id: 1, name: "Товар 1", price: 1000, unit: "шт" },
    { id: 2, name: "Товар 2", price: 2000, unit: "шт" },
    { id: 3, name: "Товар 3", price: 1500, unit: "шт" },
  ];

  const addProduct = (product: Product) => {
    const exists = products.find(p => p.id === product.id);
    if (exists) {
      toast.error("Товар уже добавлен");
      return;
    }
    
    onProductsChange([...products, { ...product, quantity: 1, total: product.price }]);
    toast.success("Товар добавлен");
  };

  const removeProduct = (productId: number) => {
    onProductsChange(products.filter(p => p.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) return;
    
    onProductsChange(
      products.map(p =>
        p.id === productId
          ? { ...p, quantity, total: p.price * quantity }
          : p
      )
    );
  };

  const filteredProducts = mockProducts.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalAmount = products.reduce((sum, p) => sum + (p.total || 0), 0);

  return (
    <div className="space-y-4">
      <div>
        <Label>Поиск товаров</Label>
        <Input
          placeholder="Введите название товара..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mt-2"
        />
      </div>

      {searchTerm && (
        <div className="space-y-2">
          <Label className="text-sm text-muted-foreground">Найденные товары</Label>
          {filteredProducts.map((product) => (
            <Card key={product.id} className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {product.price} ₽ / {product.unit}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => addProduct(product)}
                  variant="secondary"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {products.length > 0 && (
        <div className="space-y-3">
          <Label>Выбранные товары</Label>
          {products.map((product) => (
            <Card key={product.id} className="p-3">
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-primary" />
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {product.price} ₽ / {product.unit}
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => removeProduct(product.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
                
                <div className="flex items-center gap-2">
                  <Label className="text-sm min-w-[80px]">Количество:</Label>
                  <Input
                    type="number"
                    min="1"
                    value={product.quantity || 1}
                    onChange={(e) => updateQuantity(product.id, parseInt(e.target.value))}
                    className="w-24"
                  />
                  <span className="text-sm text-muted-foreground ml-auto">
                    Итого: {product.total || 0} ₽
                  </span>
                </div>
              </div>
            </Card>
          ))}
          
          <div className="p-3 bg-accent rounded-lg">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-accent-foreground">Общая сумма:</span>
              <span className="text-lg font-bold text-primary">{totalAmount} ₽</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
