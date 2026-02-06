import { act, renderHook, waitFor } from "@testing-library/react";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import { useThemePreferences } from "@/hooks/useThemePreferences";
import { ACCENT_OPTIONS } from "@/constants/themes";

describe("useThemePreferences", () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it("starts with default preferences", () => {
        const { result } = renderHook(() => useThemePreferences());
        expect(result.current.preset).toBe("modern");
        expect(result.current.base).toBe("light");
        expect(result.current.accent).toBe("black");
        expect(result.current.isDark).toBe(false);
    });

    it("applies preset themes", () => {
        const { result } = renderHook(() => useThemePreferences());

        act(() => result.current.actions.setPreset("dark"));

        expect(result.current.preset).toBe("dark");
        expect(result.current.isDark).toBe(true);
    });

    it("composes custom theme and persists selection", async () => {
        const { result, unmount } = renderHook(() => useThemePreferences());

        act(() => {
            result.current.actions.setPreset("custom");
            result.current.actions.setBase("dark");
            result.current.actions.setAccent("blue");
        });

        expect(result.current.preset).toBe("custom");
        expect(result.current.isDark).toBe(true);
        expect(result.current.theme.button).toBe(ACCENT_OPTIONS.blue.button);

        await waitFor(() =>
            expect(window.localStorage.getItem(STORAGE_KEYS.themePreset)).toBe(JSON.stringify("custom"))
        );

        unmount();

        const { result: next } = renderHook(() => useThemePreferences());
        await waitFor(() => {
            expect(next.current.preset).toBe("custom");
            expect(next.current.base).toBe("dark");
            expect(next.current.accent).toBe("blue");
        });
    });
});
