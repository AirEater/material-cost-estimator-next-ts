import { calculateMaterialCost } from "@/lib/calculator";

describe("calculateMaterialCost", () => {
    it("calculates area, subtotal, gst, and total for valid input", () => {
        const result = calculateMaterialCost({
            height: 1,
            width: 1,
            quantity: 1,
            unit: "m",
            pricePerSqFt: 10,
            gstRate: 6,
        });

        expect(result.areaSqFt).toBeCloseTo(10.7639104167, 6);
        expect(result.subtotal).toBeCloseTo(107.639104167, 6);
        expect(result.gstAmount).toBeCloseTo(6.45834625002, 6);
        expect(result.total).toBeCloseTo(114.09745041702, 6);
    });

    it("returns zero result when dimensions are invalid", () => {
        const result = calculateMaterialCost({
            height: 0,
            width: 1,
            quantity: 1,
            unit: "m",
            pricePerSqFt: 10,
            gstRate: 6,
        });

        expect(result).toEqual({
            areaSqFt: 0,
            subtotal: 0,
            gstAmount: 0,
            total: 0,
        });
    });

    it("clamps gstRate to 100 when exceeding", () => {
        const result = calculateMaterialCost({
            height: 1,
            width: 1,
            quantity: 1,
            unit: "m",
            pricePerSqFt: 10,
            gstRate: 150,
        });

        expect(result.gstAmount).toBeCloseTo(result.subtotal, 6);
        expect(result.total).toBeCloseTo(result.subtotal * 2, 6);
    });
});
