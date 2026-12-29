// Problem: Return the first n numbers in the Fibonacci sequence.
// Example: 5 -> [0, 1, 1, 2, 3].

export function fibonacci(n: number): number[] {
    if (!Number.isInteger(n) || n < 0) {
        throw new RangeError("Input must be a non-negative integer.");
    }

    const sequence: number[] = [];

    for (let i = 0; i < n; i++) {
        if (i === 0) {
            sequence.push(0);
        } else if (i === 1) {
            sequence.push(1);
        } else {
            sequence.push(sequence[i - 1] + sequence[i - 2]);
        }
    }

    return sequence;
}
