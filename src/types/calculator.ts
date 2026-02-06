import type { Unit } from "./units";

export interface CalculatorInput {
    height: number;
    width: number;
    quantity: number;
    unit: Unit;
    pricePerSqFt: number;
    gstRate: number;
  }                                                                                                                         

export interface CalculatorResult {
  areaSqFt: number;
  subtotal: number;
  gstAmount: number;
  total: number;
}