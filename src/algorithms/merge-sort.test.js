import { describe, expect, it } from "bun:test";
import Comparator from "../utils/comparator.js";
import { mergeSort } from "./merge-sort.js";

describe("merge-sort algorithm", () => {
   it("sorts numbers without mutating the original array", () => {
      const originalNumbers = [38, 27, 43, 3, 9, 82, 10];
      const sortedNumbers = mergeSort(originalNumbers);

      expect(sortedNumbers).toEqual([3, 9, 10, 27, 38, 43, 82]);
      expect(originalNumbers).toEqual([38, 27, 43, 3, 9, 82, 10]);
   });

   it("handles empty arrays, single-element arrays, and duplicate values", () => {
      expect(mergeSort([])).toEqual([]);
      expect(mergeSort([42])).toEqual([42]);
      expect(mergeSort([5, 1, 5, 3, 1, 2, 5])).toEqual([1, 1, 2, 3, 5, 5, 5]);
   });

   it("supports custom comparators including reversed order", () => {
      const reversedComparator = new Comparator();
      reversedComparator.reverse();
      expect(mergeSort([4, 1, 7, 3, 9], reversedComparator)).toEqual([9, 7, 4, 3, 1]);

      const products = [
         { name: "Desk", price: 300 },
         { name: "Lamp", price: 45 },
         { name: "Chair", price: 150 },
      ];
      const priceComparator = new Comparator(
         (firstProduct, secondProduct) => firstProduct.price - secondProduct.price,
      );

      expect(mergeSort(products, priceComparator)).toEqual([
         { name: "Lamp", price: 45 },
         { name: "Chair", price: 150 },
         { name: "Desk", price: 300 },
      ]);
   });
});
