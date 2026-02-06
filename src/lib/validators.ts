export function isPositiveFinite(value: number): boolean {
    return Number.isFinite(value) && value > 0;
}

export function normalizeGstRate(value: number): number {
    if (!Number.isFinite(value) || value < 0) return 0;
    if (value > 100) return 100;
    return value;
}
