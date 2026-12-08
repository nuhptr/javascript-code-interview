import { describe, expect, it } from "bun:test";
import Comparator from "../utils/comparator.js";
import { quickSort } from "./quick-sort.js";

describe("quick-sort algorithm", () => {
   it("sorts numbers without mutating the original array", () => {
      const originalNumbers = [10, 7, 8, 9, 1, 5];
      const sortedNumbers = quickSort(originalNumbers);

      expect(sortedNumbers).toEqual([1, 5, 7, 8, 9, 10]);
      expect(originalNumbers).toEqual([10, 7, 8, 9, 1, 5]);
   });

   it("handles empty arrays, single-element arrays, and duplicate values", () => {
      expect(quickSort([])).toEqual([]);
      expect(quickSort([99])).toEqual([99]);
      expect(quickSort([4, 2, 4, 1, 2, 4, 3])).toEqual([1, 2, 2, 3, 4, 4, 4]);
   });

   it("supports custom comparators including descending order", () => {
      const descendingComparator = new Comparator();
      descendingComparator.reverse();
      expect(quickSort([3, 8, 2, 5, 1], descendingComparator)).toEqual([8, 5, 3, 2, 1]);

      const tasks = [
         { title: "Deploy", priority: 3 },
         { title: "Fix bug", priority: 1 },
         { title: "Write tests", priority: 2 },
      ];
      const priorityComparator = new Comparator(
         (firstTask, secondTask) => firstTask.priority - secondTask.priority,
      );

      expect(quickSort(tasks, priorityComparator)).toEqual([
         { title: "Fix bug", priority: 1 },
         { title: "Write tests", priority: 2 },
         { title: "Deploy", priority: 3 },
      ]);
   });
});
