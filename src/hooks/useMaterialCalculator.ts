"use client";

import { useCallback, useMemo, useState } from "react";
import { calculateMaterialCost } from "@/lib/calculator";
import { getConversions, type UnitConversions } from "@/lib/conversions";
import { normalizeGstRate } from "@/lib/validators";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { SavedItem } from "@/types/history";
import type { Unit } from "@/types/units";
import { STORAGE_KEYS } from "@/constants/storageKeys";

const DEFAULTS = {
    height: 1,
    width: 1,
    quantity: 1,
    unit: "m" as Unit,
    pricePerSqFt: 1,
    gstRate: 0,
};

function toFiniteOr(value: number, fallback: number): number {
    return Number.isFinite(value) ? value : fallback;
}

function clampMin(value: number, min: number, fallback: number): number {
    return Math.max(min, toFiniteOr(value, fallback));
}

export function useMaterialCalculator() {
    const [height, setHeightState] = useState<number>(DEFAULTS.height);
    const [width, setWidthState] = useState<number>(DEFAULTS.width);
    const [quantity, setQuantityState] = useState<number>(DEFAULTS.quantity);
    const [unit, setUnitState] = useState<Unit>(DEFAULTS.unit);
    const [pricePerSqFt, setPricePerSqFtState] = useState<number>(DEFAULTS.pricePerSqFt);
    const [gstRate, setGstRateState] = useLocalStorage<number>(STORAGE_KEYS.gstRate, DEFAULTS.gstRate);
    const [savedItems, setSavedItems, clearSavedItemsStorage] = useLocalStorage<SavedItem[]>(
        STORAGE_KEYS.history,
        []
    );

    const input = useMemo(
        () => ({ height, width, quantity, unit, pricePerSqFt, gstRate }),
        [height, width, quantity, unit, pricePerSqFt, gstRate]
    );

    const result = useMemo(() => calculateMaterialCost(input), [input]);

    const heightConversions = useMemo<UnitConversions | null>(() => {
        return height > 0 ? getConversions(height, unit) : null;
    }, [height, unit]);

    const widthConversions = useMemo<UnitConversions | null>(() => {
        return width > 0 ? getConversions(width, unit) : null;
    }, [width, unit]);

    const listTotal = useMemo(() => {
        return savedItems.reduce((sum, item) => sum + item.total, 0);
    }, [savedItems]);

    const setHeight = useCallback((next: number) => {
        setHeightState(clampMin(next, 0, DEFAULTS.height));
    }, []);

    const setWidth = useCallback((next: number) => {
        setWidthState(clampMin(next, 0, DEFAULTS.width));
    }, []);

    const setQuantity = useCallback((next: number) => {
        setQuantityState(clampMin(next, 1, DEFAULTS.quantity));
    }, []);

    const setUnit = useCallback((next: Unit) => {
        setUnitState(next);
    }, []);

    const setPricePerSqFt = useCallback((next: number) => {
        setPricePerSqFtState(clampMin(next, 0, DEFAULTS.pricePerSqFt));
    }, []);

    const setGstRate = useCallback(
        (next: number) => {
            setGstRateState(normalizeGstRate(toFiniteOr(next, DEFAULTS.gstRate)));
        },
        [setGstRateState]
    );

    const resetInputs = useCallback(() => {
        setHeightState(DEFAULTS.height);
        setWidthState(DEFAULTS.width);
        setQuantityState(DEFAULTS.quantity);
        setUnitState(DEFAULTS.unit);
        setPricePerSqFtState(DEFAULTS.pricePerSqFt);
    }, []);

    const saveCurrentItem = useCallback(() => {
        if (result.total <= 0) return;
        const newItem: SavedItem = {
            id: Date.now(),
            height,
            width,
            unit,
            quantity,
            areaSqFt: result.areaSqFt,
            gstRate,
            total: result.total,
        };
        setSavedItems((prev) => [newItem, ...prev]);
    }, [result.total, result.areaSqFt, height, width, unit, quantity, gstRate, setSavedItems]);

    const removeItem = useCallback(
        (id: number) => {
            setSavedItems((prev) => prev.filter((item) => item.id !== id));
        },
        [setSavedItems]
    );

    const clearHistory = useCallback(() => {
        clearSavedItemsStorage();
    }, [clearSavedItemsStorage]);

    return {
        input,
        result,
        savedItems,
        listTotal,
        heightConversions,
        widthConversions,
        actions: {
            setHeight,
            setWidth,
            setQuantity,
            setUnit,
            setPricePerSqFt,
            setGstRate,
            resetInputs,
            saveCurrentItem,
            removeItem,
            clearHistory,
        },
    };
}