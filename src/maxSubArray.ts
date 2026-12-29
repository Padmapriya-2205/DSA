// Problem: Find the largest sum of any contiguous subarray.
// Example: [-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6 ([4, -1, 2, 1]).

export function maxSubArray(nums: number[]): number {
    if (nums.length === 0) {
        throw new RangeError("Input array must not be empty.");
    }

    let max = nums[0];
    let runningTotal = nums[0];

    for (let i = 1; i < nums.length; i++) {
        if (runningTotal < 0) {
            runningTotal = nums[i];
        } else {
            runningTotal += nums[i];
        }

        max = Math.max(max, runningTotal);
    }

    return max;
}
