import React, { useState, useEffect } from 'react';
import { Input } from "@/components/ui/Input";

const formatCurrency = (value) => {
  if (value === 0) return "R$ 0,00";
  const numberValue = value / 100;
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(numberValue);
};

const parseCurrency = (value) => {
  const digits = value.replace(/\D/g, "");
  if (digits === "") return 0;
  return parseInt(digits, 10);
};

export const CurrencyInput = React.forwardRef(({ value, onValueChange, ...props }, ref) => {
  const [displayValue, setDisplayValue] = useState(formatCurrency(value || 0));

  useEffect(() => {
    setDisplayValue(formatCurrency(value || 0));
  }, [value]);

  const handleChange = (e) => {
    const rawValue = e.target.value;
    const numberValue = parseCurrency(rawValue);
    setDisplayValue(formatCurrency(numberValue));
    if (onValueChange) {
      onValueChange(numberValue / 100);
    }
  };

  const handleBlur = () => {
    setDisplayValue(formatCurrency(value || 0));
  };

  const handleFocus = (e) => {
    // Seleciona o texto, mas mantém o "R$ "
    const val = e.target.value;
    if (val) {
      e.target.setSelectionRange(3, val.length);
    }
  };


  return (
    <Input
      {...props}
      ref={ref}
      value={displayValue}
      onChange={handleChange}
      onBlur={handleBlur}
      onFocus={handleFocus}
    />
  );
});