import type { Unit } from "@/types/units";

export const TO_METERS_FACTOR: Record<Unit, number> = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    ft: 0.3048,
    in: 0.0254,
};

export const FROM_METERS_FACTOR: Record<Unit, number> = {
    mm: 1000,
    cm: 100,
    m: 1,
    ft: 3.28084,
    in: 39.3700787402,
};
