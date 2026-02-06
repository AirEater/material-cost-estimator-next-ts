import type { CalculatorInput, CalculatorResult } from "@/types/calculator";
import { toMeters } from "@/lib/conversions";
import { isPositiveFinite, normalizeGstRate } from "@/lib/validators";

const SQ_METERS_TO_SQ_FEET = 10.7639104167;

const ZERO_RESULT: CalculatorResult = {
    areaSqFt: 0,
    subtotal: 0,
    gstAmount: 0,
    total: 0,
};

export function calculateAreaSqFt(
    input: Pick<CalculatorInput, "height" | "width" | "quantity" | "unit">
): number {
    if (
        !isPositiveFinite(input.height) ||
        !isPositiveFinite(input.width) ||
        !isPositiveFinite(input.quantity)
    ) {
        return 0;
    }

    const heightInMeters = toMeters(input.height, input.unit);
    const widthInMeters = toMeters(input.width, input.unit);
    const singleAreaSqM = heightInMeters * widthInMeters;
    const totalAreaSqM = singleAreaSqM * input.quantity;

    return totalAreaSqM * SQ_METERS_TO_SQ_FEET;
}

export function calculateMaterialCost(input: CalculatorInput): CalculatorResult {
    const areaSqFt = calculateAreaSqFt(input);

    if (areaSqFt === 0) {
        return ZERO_RESULT;
    }

    const safePrice = isPositiveFinite(input.pricePerSqFt) ? input.pricePerSqFt : 0;
    const gstRate = normalizeGstRate(input.gstRate);

    const subtotal = areaSqFt * safePrice;
    const gstAmount = subtotal * (gstRate / 100);
    const total = subtotal + gstAmount;

    return { areaSqFt, subtotal, gstAmount, total };
}