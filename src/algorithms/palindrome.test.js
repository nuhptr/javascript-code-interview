import { describe, expect, it } from "bun:test";
import {
   isNormalizedPalindrome,
   isPalindromeRecursive,
   isPalindromeReverse,
   isPalindromeTwoPointer,
} from "./palindrome.js";

describe("palindrome algorithms", () => {
   const exactImplementations = [
      { label: "isPalindromeReverse", implementation: isPalindromeReverse },
      { label: "isPalindromeTwoPointer", implementation: isPalindromeTwoPointer },
      { label: "isPalindromeRecursive", implementation: isPalindromeRecursive },
   ];

   for (const { label, implementation } of exactImplementations) {
      describe(label, () => {
         it("returns true for empty strings, single characters, and exact palindromes", () => {
            expect(implementation("")).toBe(true);
            expect(implementation("a")).toBe(true);
            expect(implementation("aba")).toBe(true);
            expect(implementation("abba")).toBe(true);
            expect(implementation("kodok")).toBe(true);
            expect(implementation("racecar")).toBe(true);
         });

         it("returns false for non-palindromes", () => {
            expect(implementation("ab")).toBe(false);
            expect(implementation("abca")).toBe(false);
            expect(implementation("javascript")).toBe(false);
            expect(implementation("Aba")).toBe(false);
         });
      });
   }

   describe("isNormalizedPalindrome", () => {
      it("ignores case, spaces, and punctuation when checking phrases", () => {
         expect(isNormalizedPalindrome("A man, a plan, a canal: Panama")).toBe(true);
         expect(isNormalizedPalindrome("Was it a car or a cat I saw?")).toBe(true);
         expect(isNormalizedPalindrome("No 'x' in Nixon")).toBe(true);
         expect(isNormalizedPalindrome("   ")).toBe(true);
         expect(isNormalizedPalindrome("race a car")).toBe(false);
      });
   });
});
