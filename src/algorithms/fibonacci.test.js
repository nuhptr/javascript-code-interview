import { describe, expect, it } from "bun:test";
import { fibonacciIterative, fibonacciMemoized, generateFibonacciSequence } from "./fibonacci.js";

describe("fibonacci algorithms", () => {
   describe("fibonacciIterative & fibonacciMemoized", () => {
      const expectedPairs = [
         [0, 0],
         [1, 1],
         [2, 1],
         [3, 2],
         [4, 3],
         [5, 5],
         [10, 55],
         [20, 6765],
      ];

      it("computes accurate Fibonacci numbers iteratively", () => {
         for (const [position, expectedValue] of expectedPairs) {
            expect(fibonacciIterative(position)).toBe(expectedValue);
         }
      });

      it("computes accurate Fibonacci numbers with memoization", () => {
         const sharedCache = new Map();
         for (const [position, expectedValue] of expectedPairs) {
            expect(fibonacciMemoized(position, sharedCache)).toBe(expectedValue);
         }
         expect(sharedCache.get(20)).toBe(6765);
      });

      it("throws RangeError for negative or non-integer positions", () => {
         expect(() => fibonacciIterative(-1)).toThrow(RangeError);
         expect(() => fibonacciMemoized(-2)).toThrow(RangeError);
         expect(() => fibonacciIterative(3.5)).toThrow(RangeError);
      });
   });

   describe("generateFibonacciSequence", () => {
      it("handles count of 0, 1, and multiple terms", () => {
         expect(generateFibonacciSequence(0)).toEqual([]);
         expect(generateFibonacciSequence(1)).toEqual([0]);
         expect(generateFibonacciSequence(2)).toEqual([0, 1]);
         expect(generateFibonacciSequence(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
      });

      it("throws RangeError for negative count", () => {
         expect(() => generateFibonacciSequence(-1)).toThrow(RangeError);
      });
   });
});
