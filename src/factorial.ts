// Problem: Find the factorial of a non-negative integer.
// Example: 5! -> 120.

export function factorial(n: number): number {
    if (!Number.isInteger(n) || n < 0) {
        throw new RangeError("Input must be a non-negative integer.");
    }

    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
