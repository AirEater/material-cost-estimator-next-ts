export type ThemePreset = "professional" | "modern" | "dark" | "custom";
export type ThemeBase = "light" | "modern" | "dark" | "cream";
export type ThemeAccent = "black" | "yellow" | "pink" | "blue";

export interface ThemeSelection {
    preset: ThemePreset;
    base: ThemeBase;
    accent: ThemeAccent;
}

export interface ThemeTokens {
    bg: string;
    headerBg: string;
    text: string;
    subText: string;
    button: string;
    highlight: string;
    input: string;
    gradient: string;
    icon: string;
    resultText: string;
    resultSubText: string;
    resultAccent: string;
    isDark: boolean;
}

export interface ThemePresetDefinition extends ThemeTokens {
    name: string;
}

export interface ThemeAccentDefinition {
    name: string;
    accent: string;
    button: string;
    highlightLight: string;
    highlightDark: string;
    icon: string;
    resultAccent: string;
}