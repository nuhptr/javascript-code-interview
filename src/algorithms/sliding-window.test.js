import { describe, expect, it } from "bun:test";
import { findLongestUniqueSubstringLength, findMaximumSubarraySum } from "./sliding-window.js";

describe("sliding-window algorithms", () => {
   describe("findMaximumSubarraySum", () => {
      it("computes the maximum contiguous subarray sum using Kadane's algorithm", () => {
         expect(findMaximumSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6);
         expect(findMaximumSubarraySum([5, 4, -1, 7, 8])).toBe(23);
         expect(findMaximumSubarraySum([1])).toBe(1);
      });

      it("handles all-negative arrays and empty arrays correctly", () => {
         expect(findMaximumSubarraySum([-8, -3, -6, -2, -5])).toBe(-2);
         expect(findMaximumSubarraySum([])).toBe(0);
      });
   });

   describe("findLongestUniqueSubstringLength", () => {
      it("finds the longest substring without repeating characters", () => {
         expect(findLongestUniqueSubstringLength("abcabcbb")).toBe(3);
         expect(findLongestUniqueSubstringLength("bbbbb")).toBe(1);
         expect(findLongestUniqueSubstringLength("pwwkew")).toBe(3);
         expect(findLongestUniqueSubstringLength("abcdef")).toBe(6);
         expect(findLongestUniqueSubstringLength("dvdf")).toBe(3);
      });

      it("handles empty and single-character strings", () => {
         expect(findLongestUniqueSubstringLength("")).toBe(0);
         expect(findLongestUniqueSubstringLength("z")).toBe(1);
      });
   });
});
