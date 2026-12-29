// Problem: Return each duplicated number once, in the order it first becomes
// a duplicate. Do not use Array.includes().
// Example: [5, 5, 5, 10, 10, 20] -> [5, 10].

export function findDuplicates(arr: number[]): number[] {
    const counts = new Map<number, number>();
    const duplicates: number[] = [];

    for (const value of arr) {
        const count = counts.get(value) ?? 0;
        counts.set(value, count + 1);

        if (count === 1) {
            duplicates.push(value);
        }
    }

    return duplicates;
}
