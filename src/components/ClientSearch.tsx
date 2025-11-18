import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Search, User } from "lucide-react";
import { Client } from "@/types/tablecrm";
import { toast } from "sonner";

interface ClientSearchProps {
  onClientSelect: (client: Client | null) => void;
  selectedClient: Client | null;
}

export function ClientSearch({ onClientSelect, selectedClient }: ClientSearchProps) {
  const [phone, setPhone] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!phone.trim()) {
      toast.error("Введите номер телефона");
      return;
    }

    setIsSearching(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock client data
      const mockClient: Client = {
        id: 1,
        phone: phone,
        name: "Тестовый клиент",
        email: "client@example.com"
      };
      
      onClientSelect(mockClient);
      toast.success("Клиент найден");
    } catch (error) {
      toast.error("Клиент не найден");
      onClientSelect(null);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-3">
      <Label htmlFor="phone">Телефон клиента</Label>
      <div className="flex gap-2">
        <Input
          id="phone"
          type="tel"
          placeholder="+7 (___) ___-__-__"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="flex-1"
        />
        <Button
          type="button"
          onClick={handleSearch}
          disabled={isSearching}
          variant="secondary"
        >
          <Search className="h-4 w-4" />
        </Button>
      </div>
      
      {selectedClient && (
        <div className="flex items-center gap-2 p-3 bg-accent rounded-lg border border-border">
          <User className="h-4 w-4 text-accent-foreground" />
          <div className="flex-1 text-sm">
            <p className="font-medium text-accent-foreground">{selectedClient.name}</p>
            <p className="text-muted-foreground">{selectedClient.phone}</p>
          </div>
        </div>
      )}
    </div>
  );
}
