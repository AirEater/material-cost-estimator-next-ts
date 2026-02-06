import { act, renderHook, waitFor } from "@testing-library/react";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import { useMaterialCalculator } from "@/hooks/useMaterialCalculator";

describe("useMaterialCalculator", () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it("updates derived results from input actions", () => {
        const { result } = renderHook(() => useMaterialCalculator());

        act(() => {
            result.current.actions.setHeight(2);
            result.current.actions.setWidth(2);
            result.current.actions.setQuantity(1);
            result.current.actions.setPricePerSqFt(1);
        });

        expect(result.current.input.height).toBe(2);
        expect(result.current.input.width).toBe(2);
        // 2m x 2m = 4 sq meters = 43.0556 sq ft
        expect(result.current.result.areaSqFt).toBeCloseTo(43.0556416668, 4);
        expect(result.current.result.total).toBeCloseTo(result.current.result.subtotal, 6);
    });

    it("saves, removes, and clears history", () => {
        const { result } = renderHook(() => useMaterialCalculator());

        // Set some valid values first
        act(() => {
            result.current.actions.setHeight(2);
            result.current.actions.setWidth(2);
            result.current.actions.setPricePerSqFt(10);
        });

        // Save and verify
        act(() => result.current.actions.saveCurrentItem());
        expect(result.current.savedItems).toHaveLength(1);

        const id = result.current.savedItems[0].id;
        expect(id).toBeDefined();

        // Remove item by id
        act(() => result.current.actions.removeItem(id));
        expect(result.current.savedItems).toHaveLength(0);

        // Save again
        act(() => result.current.actions.saveCurrentItem());
        expect(result.current.savedItems.length).toBeGreaterThan(0);

        // Clear all
        act(() => result.current.actions.clearHistory());
        expect(result.current.savedItems).toHaveLength(0);
        expect(result.current.listTotal).toBe(0);
    });

    it("persists GST rate and history across remounts", async () => {
        const { result, unmount } = renderHook(() => useMaterialCalculator());

        act(() => {
            result.current.actions.setHeight(2);
            result.current.actions.setWidth(2);
            result.current.actions.setPricePerSqFt(10);
            result.current.actions.setGstRate(12);
            result.current.actions.saveCurrentItem();
        });

        await waitFor(() =>
            expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.history) ?? "[]")).toHaveLength(1)
        );

        unmount();

        const { result: next } = renderHook(() => useMaterialCalculator());
        await waitFor(() => {
            expect(next.current.input.gstRate).toBe(12);
            expect(next.current.savedItems).toHaveLength(1);
        });
    });
});
