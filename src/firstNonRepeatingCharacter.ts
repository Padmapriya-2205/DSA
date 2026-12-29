// Problem: Find the first character that appears exactly once, or return null
// if every character repeats.
// Example: "swiss" -> "w".

export function firstNonRepeatingCharacter(input: string): string | null {
    const counts = new Map<string, number>();

    for (const character of input) {
        counts.set(character, (counts.get(character) ?? 0) + 1);
    }

    for (const character of input) {
        if (counts.get(character) === 1) {
            return character;
        }
    }

    return null;
}
