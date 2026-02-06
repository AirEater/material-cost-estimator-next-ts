import type { Unit } from "./units";
export interface SavedItem {
    id: number;
    height: number;
    width: number;
    unit: Unit;
    quantity: number;
    areaSqFt: number;
    gstRate: number;
    total: number;
}