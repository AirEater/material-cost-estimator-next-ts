import { act, renderHook, waitFor } from "@testing-library/react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

describe("useLocalStorage", () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it("uses fallback when key is missing", () => {
        const { result } = renderHook(() => useLocalStorage<number>("k", 5));
        expect(result.current[0]).toBe(5);
    });

    it("hydrates from existing localStorage value", async () => {
        window.localStorage.setItem("k", JSON.stringify(42));
        const { result } = renderHook(() => useLocalStorage<number>("k", 0));
        await waitFor(() => expect(result.current[0]).toBe(42));
    });

    it("falls back on corrupted JSON", async () => {
        window.localStorage.setItem("k", "{bad-json");
        const { result } = renderHook(() => useLocalStorage<number>("k", 7));
        await waitFor(() => expect(result.current[0]).toBe(7));
    });

    it("sets value, persists, and removes correctly", async () => {
        const { result } = renderHook(() => useLocalStorage<number>("k", 1));

        act(() => result.current[1](9));
        await waitFor(() => expect(window.localStorage.getItem("k")).toBe("9"));

        act(() => result.current[2]());
        expect(result.current[0]).toBe(1);
        expect(window.localStorage.getItem("k")).toBeNull();
    });
});
