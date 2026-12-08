import { describe, expect, it } from "bun:test";
import Comparator from "../utils/comparator.js";
import { binarySearchIterative, binarySearchRecursive } from "./binary-search.js";

describe("binary-search algorithms", () => {
   const implementations = [
      { label: "binarySearchIterative", implementation: binarySearchIterative },
      { label: "binarySearchRecursive", implementation: binarySearchRecursive },
   ];

   for (const { label, implementation } of implementations) {
      describe(label, () => {
         it("finds elements in sorted primitive arrays and returns -1 when absent", () => {
            const sortedNumbers = [1, 3, 5, 7, 9, 11, 15];

            expect(implementation(sortedNumbers, 1)).toBe(0);
            expect(implementation(sortedNumbers, 7)).toBe(3);
            expect(implementation(sortedNumbers, 15)).toBe(6);
            expect(implementation(sortedNumbers, 8)).toBe(-1);
            expect(implementation([], 5)).toBe(-1);
         });

         it("supports custom object comparators via dependency injection", () => {
            const sortedUsers = [
               { identifier: 10, name: "Alice" },
               { identifier: 25, name: "Bob" },
               { identifier: 42, name: "Charlie" },
               { identifier: 88, name: "Diana" },
            ];

            const userComparator = new Comparator((firstUser, secondUser) => {
               if (firstUser.identifier === secondUser.identifier) {
                  return 0;
               }
               return firstUser.identifier < secondUser.identifier ? -1 : 1;
            });

            expect(implementation(sortedUsers, { identifier: 42 }, userComparator)).toBe(2);
            expect(implementation(sortedUsers, { identifier: 99 }, userComparator)).toBe(-1);
         });
      });
   }
});
