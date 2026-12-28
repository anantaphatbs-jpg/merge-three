# merge-three

TypeScript function that merges three sorted arrays into one array sorted in ascending order, without using any sort function.

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

- `collection_1` and `collection_2` are sorted ascending.
- `collection_3` is sorted descending.
- The result is sorted ascending.

## Approach

1. `mergeTwo` merges two ascending arrays with two pointers.
2. `reverseList` reverses an array with a loop.
3. `merge` merges `collection_1` and `collection_2`, reverses `collection_3`, then merges the two results.

Time complexity is O(n) for n total elements.

## Setup

Requires Node.js 18 or newer.

```
git clone https://github.com/anantaphatbs-jpg/merge-three.git
cd merge-three
npm install
```

## Run the unit tests

```
npm test
```

## Type check

```
npx tsc --noEmit
```

## Files

- `src/merge.ts` contains `merge`, `mergeTwo` and `reverseList`.
- `src/merge.test.ts` contains the unit tests (Vitest).

## AI assistance disclosure

I designed the algorithm and wrote the logic of `mergeTwo`, `reverseList` and `merge` myself, and I chose the edge cases for the unit tests. I used Claude (an AI assistant) only for fixing syntax errors, setting up the project (TypeScript and Vitest), writing the README, and uploading the code to GitHub.
