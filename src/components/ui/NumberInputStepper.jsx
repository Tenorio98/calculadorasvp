import React from 'react';
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Minus, Plus } from "lucide-react";

export const NumberInputStepper = ({ value, onValueChange, min = 0, max = 100, step = 1, label, disabled = false }) => {
  
  const increment = () => {
    const newValue = Math.min(max, value + step);
    onValueChange(newValue);
  };

  const decrement = () => {
    const newValue = Math.max(min, value - step);
    onValueChange(newValue);
  };

  const handleChange = (e) => {
    let newValue = parseInt(e.target.value, 10);
    if (isNaN(newValue)) {
      newValue = min;
    }
    newValue = Math.max(min, Math.min(max, newValue));
    onValueChange(newValue);
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-800">{label}</label>
      <div className="flex items-center space-x-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={decrement}
          disabled={disabled || value <= min}
          className="h-10 w-10 p-0 bg-white/80 border-gray-200 hover:bg-gray-50"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Input
          type="number"
          value={value}
          onChange={handleChange}
          min={min}
          max={max}
          disabled={disabled}
          className="w-20 text-center bg-white/80 border-gray-200 focus:ring-2 focus:ring-blue-500"
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={increment}
          disabled={disabled || value >= max}
          className="h-10 w-10 p-0 bg-white/80 border-gray-200 hover:bg-gray-50"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};