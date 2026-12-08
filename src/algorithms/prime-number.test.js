import { describe, expect, it } from "bun:test";
import { findPrimesUpTo, isPrimeNumber } from "./prime-number.js";

describe("prime-number algorithms", () => {
   describe("isPrimeNumber", () => {
      it("returns false for numbers less than 2 and non-integers", () => {
         expect(isPrimeNumber(-7)).toBe(false);
         expect(isPrimeNumber(0)).toBe(false);
         expect(isPrimeNumber(1)).toBe(false);
         expect(isPrimeNumber(2.5)).toBe(false);
      });

      it("identifies prime and composite numbers accurately", () => {
         expect(isPrimeNumber(2)).toBe(true);
         expect(isPrimeNumber(3)).toBe(true);
         expect(isPrimeNumber(4)).toBe(false);
         expect(isPrimeNumber(17)).toBe(true);
         expect(isPrimeNumber(25)).toBe(false);
         expect(isPrimeNumber(97)).toBe(true);
         expect(isPrimeNumber(100)).toBe(false);
      });
   });

   describe("findPrimesUpTo", () => {
      it("returns an empty array when upperLimit is less than 2", () => {
         expect(findPrimesUpTo(1)).toEqual([]);
         expect(findPrimesUpTo(0)).toEqual([]);
         expect(findPrimesUpTo(-10)).toEqual([]);
      });

      it("finds all primes up to the given bound using Sieve of Eratosthenes", () => {
         expect(findPrimesUpTo(2)).toEqual([2]);
         expect(findPrimesUpTo(10)).toEqual([2, 3, 5, 7]);
         expect(findPrimesUpTo(30)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
      });
   });
});
