import { useState, useEffect } from "react";
import { AuthForm } from "@/components/AuthForm";
import { OrderForm } from "@/components/OrderForm";

const Index = () => {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Check for saved token in localStorage
    const savedToken = localStorage.getItem("tablecrm_token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const handleAuth = (newToken: string) => {
    localStorage.setItem("tablecrm_token", newToken);
    setToken(newToken);
  };

  if (!token) {
    return <AuthForm onAuth={handleAuth} />;
  }

  return <OrderForm token={token} />;
};

export default Index;
