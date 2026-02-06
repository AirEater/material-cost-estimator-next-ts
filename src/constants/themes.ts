import type {
    ThemePreset,
    ThemeBase,
    ThemeAccent,
    ThemeTokens,
    ThemePresetDefinition,
    ThemeAccentDefinition,
} from "@/types/theme";

/**
 * Pre-built theme presets (professional, modern, dark)
 */
export const THEME_PRESETS: Record<Exclude<ThemePreset, "custom">, ThemePresetDefinition> = {
    professional: {
        name: "Professional",
        bg: "bg-slate-50",
        headerBg: "bg-white/80",
        text: "text-slate-800",
        subText: "text-slate-500",
        button: "bg-blue-600 hover:bg-blue-700",
        highlight: "bg-blue-50",
        input: "bg-slate-50 border-slate-200 focus:ring-blue-500/20 focus:border-blue-500",
        gradient: "from-slate-900 to-slate-800",
        icon: "text-blue-500",
        resultText: "text-white",
        resultSubText: "text-slate-400",
        resultAccent: "text-blue-400",
        isDark: false,
    },
    modern: {
        name: "Modern Tech",
        bg: "bg-indigo-50",
        headerBg: "bg-white/60",
        text: "text-indigo-950",
        subText: "text-indigo-400",
        button: "bg-violet-600 hover:bg-violet-700",
        highlight: "bg-violet-50",
        input: "bg-white border-indigo-100 focus:ring-violet-500/20 focus:border-violet-500",
        gradient: "from-violet-600 to-indigo-600",
        icon: "text-violet-500",
        resultText: "text-white",
        resultSubText: "text-indigo-200",
        resultAccent: "text-pink-300",
        isDark: false,
    },
    dark: {
        name: "Sleek Dark",
        bg: "bg-slate-950",
        headerBg: "bg-slate-900/80",
        text: "text-slate-100",
        subText: "text-slate-400",
        button: "bg-cyan-600 hover:bg-cyan-500",
        highlight: "bg-slate-800",
        input: "bg-slate-800 border-slate-700 focus:ring-cyan-500/20 focus:border-cyan-500 text-slate-100",
        gradient: "from-slate-900 to-black",
        icon: "text-cyan-400",
        resultText: "text-white",
        resultSubText: "text-slate-400",
        resultAccent: "text-cyan-400",
        isDark: true,
    },
};

/**
 * Base style options for custom theme composition
 */
export const BASE_OPTIONS: Record<ThemeBase, Omit<ThemeTokens, "button" | "highlight" | "icon" | "resultAccent"> & { name: string }> = {
    light: {
        name: "Clean Light",
        isDark: false,
        bg: "bg-slate-50",
        headerBg: "bg-white/80",
        text: "text-slate-800",
        subText: "text-slate-500",
        input: "bg-slate-50 border-slate-200 focus:ring-blue-500/20 focus:border-blue-500",
        gradient: "from-slate-900 to-slate-800",
        resultText: "text-white",
        resultSubText: "text-slate-400",
    },
    modern: {
        name: "Soft Indigo",
        isDark: false,
        bg: "bg-indigo-50",
        headerBg: "bg-white/60",
        text: "text-indigo-950",
        subText: "text-indigo-400",
        input: "bg-white border-indigo-100 focus:ring-violet-500/20 focus:border-violet-500",
        gradient: "from-violet-600 to-indigo-600",
        resultText: "text-white",
        resultSubText: "text-indigo-200",
    },
    dark: {
        name: "Sleek Dark",
        isDark: true,
        bg: "bg-slate-950",
        headerBg: "bg-slate-900/80",
        text: "text-slate-100",
        subText: "text-slate-400",
        input: "bg-slate-800 border-slate-700 focus:ring-cyan-500/20 focus:border-cyan-500 text-slate-100",
        gradient: "from-slate-900 to-black",
        resultText: "text-white",
        resultSubText: "text-slate-400",
    },
    cream: {
        name: "Warm Cream",
        isDark: false,
        bg: "bg-stone-50",
        headerBg: "bg-white/80",
        text: "text-stone-800",
        subText: "text-stone-500",
        input: "bg-white border-stone-200 focus:ring-orange-500/20 focus:border-orange-500",
        gradient: "from-stone-800 to-stone-700",
        resultText: "text-white",
        resultSubText: "text-stone-300",
    },
};

/**
 * Accent color options for custom theme composition
 */
export const ACCENT_OPTIONS: Record<ThemeAccent, ThemeAccentDefinition> = {
    black: {
        name: "Graphix Black",
        accent: "text-[#323132]",
        button: "bg-[#323132] hover:bg-[#1a1819]",
        highlightLight: "bg-gray-50",
        highlightDark: "bg-[#323132]/20",
        icon: "text-[#323132]",
        resultAccent: "text-[#4a494a]",
    },
    yellow: {
        name: "Maze Yellow",
        accent: "text-[#ede709]",
        button: "bg-[#ede709] hover:bg-[#d4ce08]",
        highlightLight: "bg-yellow-50",
        highlightDark: "bg-[#ede709]/20",
        icon: "text-[#ede709]",
        resultAccent: "text-[#ede709]",
    },
    pink: {
        name: "Graphix Pink",
        accent: "text-[#c4037f]",
        button: "bg-[#c4037f] hover:bg-[#a00369]",
        highlightLight: "bg-pink-50",
        highlightDark: "bg-[#c4037f]/20",
        icon: "text-[#c4037f]",
        resultAccent: "text-[#e04a9f]",
    },
    blue: {
        name: "Maze Blue",
        accent: "text-[#0092d0]",
        button: "bg-[#0092d0] hover:bg-[#007ab0]",
        highlightLight: "bg-blue-50",
        highlightDark: "bg-[#0092d0]/20",
        icon: "text-[#0092d0]",
        resultAccent: "text-[#00a8f0]",
    },
};

/**
 * Resolve a custom theme by composing base + accent options
 */
export function resolveCustomTheme(base: ThemeBase, accent: ThemeAccent): ThemeTokens {
    const baseTokens = BASE_OPTIONS[base];
    const accentTokens = ACCENT_OPTIONS[accent];

    return {
        ...baseTokens,
        button: accentTokens.button,
        highlight: baseTokens.isDark ? accentTokens.highlightDark : accentTokens.highlightLight,
        icon: accentTokens.icon,
        resultAccent: accentTokens.resultAccent,
    };
}

/**
 * Resolve the active theme tokens based on selection
 */
export function resolveTheme(
    preset: ThemePreset,
    base: ThemeBase,
    accent: ThemeAccent
): ThemeTokens {
    if (preset === "custom") {
        return resolveCustomTheme(base, accent);
    }
    return THEME_PRESETS[preset];
}
