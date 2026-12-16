# TypeScript DSA Practice

This repository is for practicing Data Structures and Algorithms with TypeScript. I use it to understand basic loops, conditions, strings, numbers, and patterns by writing and testing small solutions.

The problems here are simple and beginner-friendly. I keep each solution in a separate file so it is easier to read, run, and practice.

## What I Practice

Most of these problems helped me learn:

- `for` and `while` loops
- Nested loops
- `if` and `else` conditions
- String and character operations
- Filtering text with regular expressions
- Number calculations
- The `%` operator
- Maps and character counting
- TypeScript functions
- Building patterns with stars and numbers

## Files

| File | What I solved |
| --- | --- |
| `src/main.ts` | Runs the butterfly pattern |
| `src/butterflyStarPattern.ts` | Prints a butterfly pattern |
| `src/centeredPyramidStarPattern.ts` | Prints a centered star pyramid |
| `src/hollowSquareStarPattern.ts` | Prints a hollow square |
| `src/increasingStarTriangle.ts` | Prints an increasing star triangle |
| `src/progressiveNumberTriangle.ts` | Prints consecutive numbers in a triangle |
| `src/invertedNumberTriangle.ts` | Prints a decreasing number triangle |
| `src/invertedNumberTriangleNestedLoops.ts` | Prints a decreasing triangle using nested loops |
| `src/reverseNumber.ts` | Reverses the digits of a number |
| `src/palindrome.ts` | Checks whether a string is a palindrome |
| `src/anagram.ts` | Checks whether two strings are anagrams |

## Pattern Problems

### Butterfly Pattern

I made a pattern where the stars increase in the top half and decrease in the bottom half.

```text
*        *
**      **
***    ***
****  ****
**********
****  ****
***    ***
**      **
*        *
```

I calculate the number of rows using `2 * n - 1`. In each row, I calculate the number of stars and spaces. This keeps the pattern symmetric.

### Centered Pyramid

This pattern prints stars in the middle and spaces on the sides.

```text
    *
   ***
  *****
 *******
*********
```

I calculate the stars as `(i * 2) - 1`. I also calculate the spaces using `n - i`.

### Hollow Square

This pattern prints stars only at the border of the square.

```text
*****
*   *
*   *
*   *
*****
```

I check whether the current position is in the first or last row or in the first or last column.

### Increasing Star Triangle

This is a simple left-aligned triangle.

```text
*
**
***
****
*****
```

The outer loop controls the rows. The inner loop prints the stars for each row.

## Number Problems

### Reverse a Number

I reversed a number by taking its last digit using `n % 10`.

```text
Input: 1234
Output: 4321
```

In every loop, I add the last digit to the reversed number and remove that digit using `Math.floor(n / 10)`.

### Progressive Number Triangle

This pattern prints numbers continuously in triangular rows.

```text
1
2 3
4 5 6
7 8 9 10
11 12 13 14 15
```

I use one variable to store the next number. It continues when the next row starts.

### Inverted Number Triangle

This triangle starts at the largest row and becomes smaller.

```text
12345
1234
123
12
1
```

I changed the loop limit for each row so that every row prints fewer numbers.

## String Problems

### Palindrome

A palindrome reads the same from left to right and right to left.

Examples:

- `madam`
- `level`
- `racecar`

I compare the characters from the beginning and the end of the string. If all characters match, the string is a palindrome.

### Anagram

Two strings are anagrams if they have the same characters in the same count.

```text
listen
silent
```

I remove spaces and use a `Map` to count characters from the first string. Then I compare the characters from the second string and reduce or remove each count.

If the map is empty at the end, both strings are anagrams.

### Counting Vowels and Consonants

I also wrote a function that counts the vowels and consonants in a string. First, I remove anything that is not a letter and convert the remaining letters to lowercase. Then I go through each letter: if it is `a`, `e`, `i`, `o`, or `u`, I count it as a vowel; otherwise, I count it as a consonant.

The function returns both counts in an object. For example, spaces and punctuation are ignored, so only the letters in the input are counted.

## How to Run

Install the dependencies:

```bash
npm install
```

Compile the TypeScript files:

```bash
npx tsc
```

Run the main JavaScript file:

```bash
node dist/main.js
```

You can also compile and watch for changes:

```bash
npm run dev
```

## How I Test a Solution

1. I open or create a file inside `src`.
2. I export the function I want to test.
3. I import it in `src/main.ts`.
4. I call the function with a sample value.
5. I compile the project.
6. I run `node dist/main.js` and check the output.

## Next Practice Ideas

- Add more pattern problems
- Add input validation
- Write unit tests
- Practice regular expressions
- Add a pattern for a hollow pyramid
- Practice more string problems
- Improve the TypeScript types
