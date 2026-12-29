// Problem: Check whether a non-negative integer equals the sum of its digits
// raised to the number of digits.
// Example: 9474 -> true because 9^4 + 4^4 + 7^4 + 4^4 = 9474.

export function isArmstrongNumber(num: number): boolean {
    if (!Number.isInteger(num) || num < 0) {
        return false;
    }

    const digits = String(num);
    const power = digits.length;
    let remaining = num;
    let sum = 0;

    while (remaining > 0) {
        const digit = remaining % 10;
        sum += Math.pow(digit, power);
        remaining = Math.floor(remaining / 10);
    }

    return sum === num;
}
