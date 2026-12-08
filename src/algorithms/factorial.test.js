import { describe, expect, it } from "bun:test";
import { factorialIterative, factorialRecursive, factorialTailRecursive } from "./factorial.js";

describe("factorial algorithms", () => {
   const implementations = [
      { label: "factorialIterative", implementation: factorialIterative },
      { label: "factorialRecursive", implementation: factorialRecursive },
      { label: "factorialTailRecursive", implementation: factorialTailRecursive },
   ];

   for (const { label, implementation } of implementations) {
      describe(label, () => {
         it("returns 1 for zero and negative integers", () => {
            expect(implementation(0)).toBe(1);
            expect(implementation(-1)).toBe(1);
            expect(implementation(-5)).toBe(1);
         });

         it("computes factorials for positive integers", () => {
            expect(implementation(1)).toBe(1);
            expect(implementation(2)).toBe(2);
            expect(implementation(3)).toBe(6);
            expect(implementation(4)).toBe(24);
            expect(implementation(5)).toBe(120);
            expect(implementation(10)).toBe(3628800);
         });

         it("throws RangeError for non-integer inputs", () => {
            expect(() => implementation(2.5)).toThrow(RangeError);
            expect(() => implementation(Number.NaN)).toThrow(RangeError);
         });
      });
   }
});
