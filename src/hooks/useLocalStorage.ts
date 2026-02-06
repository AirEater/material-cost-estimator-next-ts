"use client";

import { useCallback, useEffect, useState } from "react";

function readLocalStorageValue<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? fallback : (JSON.parse(raw) as T);
    } catch {
        return fallback;
    }
}

export function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValue] = useState<T>(() => readLocalStorageValue(key, initialValue));

    // Write to localStorage when value changes
    useEffect(() => {
        if (typeof window === "undefined") return;

        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignore storage write errors (quota/privacy mode)
        }
    }, [key, value]);

    // Remove from localStorage
    const remove = useCallback(() => {
        if (typeof window === "undefined") return;
        window.localStorage.removeItem(key);
        setValue(initialValue);
    }, [key, initialValue]);

    return [value, setValue, remove] as const;
}
