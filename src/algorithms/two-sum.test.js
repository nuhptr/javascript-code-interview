import { describe, expect, it } from "bun:test";
import { findTwoSumIndices, findTwoSumSorted } from "./two-sum.js";

describe("two-sum algorithms", () => {
   describe("findTwoSumIndices", () => {
      it("finds matching indices in unsorted arrays including negative and duplicate values", () => {
         expect(findTwoSumIndices([2, 7, 11, 15], 9)).toEqual([0, 1]);
         expect(findTwoSumIndices([3, 2, 4], 6)).toEqual([1, 2]);
         expect(findTwoSumIndices([3, 3], 6)).toEqual([0, 1]);
         expect(findTwoSumIndices([-4, 1, 7, 10], 6)).toEqual([0, 3]);
      });

      it("returns null when no pair matches or array has fewer than two elements", () => {
         expect(findTwoSumIndices([1, 2, 3], 10)).toBeNull();
         expect(findTwoSumIndices([5], 5)).toBeNull();
         expect(findTwoSumIndices([], 0)).toBeNull();
      });
   });

   describe("findTwoSumSorted", () => {
      it("finds matching indices in ascending sorted arrays using two pointers", () => {
         expect(findTwoSumSorted([1, 2, 4, 7, 11, 15], 9)).toEqual([1, 3]);
         expect(findTwoSumSorted([-5, -2, 0, 3, 8], 1)).toEqual([1, 3]);
         expect(findTwoSumSorted([2, 2, 5], 4)).toEqual([0, 1]);
      });

      it("returns null when no pair sums to targetSum", () => {
         expect(findTwoSumSorted([1, 3, 5, 8], 20)).toBeNull();
         expect(findTwoSumSorted([], 5)).toBeNull();
      });
   });
});
