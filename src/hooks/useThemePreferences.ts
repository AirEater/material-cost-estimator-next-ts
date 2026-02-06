"use client";

import { useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import { resolveTheme, THEME_PRESETS, BASE_OPTIONS, ACCENT_OPTIONS } from "@/constants/themes";
import type { ThemePreset, ThemeBase, ThemeAccent, ThemeTokens } from "@/types/theme";

const DEFAULTS = {
    preset: "modern" as ThemePreset,
    base: "light" as ThemeBase,
    accent: "black" as ThemeAccent,
};

export function useThemePreferences() {
    const [preset, setPreset] = useLocalStorage<ThemePreset>(STORAGE_KEYS.themePreset, DEFAULTS.preset);
    const [base, setBase] = useLocalStorage<ThemeBase>(STORAGE_KEYS.themeBase, DEFAULTS.base);
    const [accent, setAccent] = useLocalStorage<ThemeAccent>(STORAGE_KEYS.themeAccent, DEFAULTS.accent);

    const theme: ThemeTokens = useMemo(() => resolveTheme(preset, base, accent), [preset, base, accent]);

    const isDark = useMemo(() => {
        if (preset === "custom") {
            return BASE_OPTIONS[base].isDark;
        }
        return preset === "dark";
    }, [preset, base]);

    return {
        preset,
        base,
        accent,
        theme,
        isDark,
        presetOptions: THEME_PRESETS,
        baseOptions: BASE_OPTIONS,
        accentOptions: ACCENT_OPTIONS,
        actions: {
            setPreset,
            setBase,
            setAccent,
        },
    };
}
