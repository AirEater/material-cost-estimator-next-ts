import { FROM_METERS_FACTOR, TO_METERS_FACTOR } from "@/constants/conversionFactors";
import type { Unit } from "@/types/units";

export interface UnitConversions {
    mm: number;
    cm: number;
    m: number;
    ft: number;
    in: number;
}

export function toMeters(value: number, unit: Unit): number {
    return value * TO_METERS_FACTOR[unit];
}

export function fromMeters(valueInMeters: number, unit: Unit): number {
    return valueInMeters * FROM_METERS_FACTOR[unit];
}

export function getConversions(value: number, unit: Unit): UnitConversions {
    const valueInMeters = toMeters(value, unit);

    return {
        mm: fromMeters(valueInMeters, "mm"),
        cm: fromMeters(valueInMeters, "cm"),
        m: fromMeters(valueInMeters, "m"),
        ft: fromMeters(valueInMeters, "ft"),
        in: fromMeters(valueInMeters, "in"),
    };
}
