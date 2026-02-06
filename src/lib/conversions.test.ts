import { fromMeters, getConversions, toMeters } from "@/lib/conversions";

describe("conversions", () => {
    it("converts supported units to meters", () => {
        expect(toMeters(1000, "mm")).toBeCloseTo(1, 8);
        expect(toMeters(100, "cm")).toBeCloseTo(1, 8);
        expect(toMeters(1, "m")).toBeCloseTo(1, 8);
        expect(toMeters(1, "in")).toBeCloseTo(0.0254, 8);
    });

    it("converts meters to supported units", () => {
        expect(fromMeters(1, "mm")).toBeCloseTo(1000, 8);
        expect(fromMeters(1, "cm")).toBeCloseTo(100, 8);
        expect(fromMeters(1, "m")).toBeCloseTo(1, 8);
    });

    it("returns full conversion map", () => {
        const result = getConversions(1, "m");

        expect(result.mm).toBeCloseTo(1000, 8);
        expect(result.cm).toBeCloseTo(100, 8);
        expect(result.m).toBeCloseTo(1, 8);
        expect(result.ft).toBeCloseTo(3.28084, 5);
        expect(result.in).toBeCloseTo(39.3700787402, 6);
    });
});