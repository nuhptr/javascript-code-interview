import { describe, expect, it } from "bun:test";
import Comparator from "../utils/comparator.js";
import { BinarySearchTree, BinarySearchTreeNode } from "./binary-search-tree.js";

describe("BinarySearchTree", () => {
   it("handles empty tree queries and traversals safely", () => {
      const tree = new BinarySearchTree();

      expect(tree.root).toBeNull();
      expect(tree.contains(10)).toBe(false);
      expect(tree.findMinimum()).toBeNull();
      expect(tree.findMaximum()).toBeNull();
      expect(tree.inOrderTraversal()).toEqual([]);
      expect(tree.preOrderTraversal()).toEqual([]);
      expect(tree.postOrderTraversal()).toEqual([]);
      expect(tree.levelOrderTraversal()).toEqual([]);
   });

   it("inserts numbers, checks membership, finds extrema, and runs all traversals", () => {
      const tree = new BinarySearchTree();
      const inputNumbers = [10, 5, 15, 3, 7, 12, 18, 10];

      for (const numberValue of inputNumbers) {
         tree.insert(numberValue);
      }

      expect(tree.root).toBeInstanceOf(BinarySearchTreeNode);
      expect(tree.root.value).toBe(10);
      expect(tree.contains(7)).toBe(true);
      expect(tree.contains(18)).toBe(true);
      expect(tree.contains(99)).toBe(false);

      expect(tree.findMinimum()).toBe(3);
      expect(tree.findMaximum()).toBe(18);

      expect(tree.inOrderTraversal()).toEqual([3, 5, 7, 10, 12, 15, 18]);
      expect(tree.preOrderTraversal()).toEqual([10, 5, 3, 7, 15, 12, 18]);
      expect(tree.postOrderTraversal()).toEqual([3, 7, 5, 12, 18, 15, 10]);
      expect(tree.levelOrderTraversal()).toEqual([10, 5, 15, 3, 7, 12, 18]);
   });

   it("orders custom objects using an injected Comparator", () => {
      const priorityComparator = new Comparator((firstTask, secondTask) => {
         if (firstTask.priority === secondTask.priority) {
            return 0;
         }

         return firstTask.priority < secondTask.priority ? -1 : 1;
      });

      const taskTree = new BinarySearchTree(priorityComparator);
      taskTree
         .insert({ priority: 3, title: "Write documentation" })
         .insert({ priority: 1, title: "Fix production outage" })
         .insert({ priority: 5, title: "Refactor legacy script" })
         .insert({ priority: 2, title: "Review pull request" });

      expect(taskTree.contains({ priority: 2 })).toBe(true);
      expect(taskTree.contains({ priority: 4 })).toBe(false);
      expect(taskTree.findMinimum()).toEqual({
         priority: 1,
         title: "Fix production outage",
      });
      expect(taskTree.findMaximum()).toEqual({
         priority: 5,
         title: "Refactor legacy script",
      });

      const sortedPriorities = taskTree.inOrderTraversal().map((task) => task.priority);
      expect(sortedPriorities).toEqual([1, 2, 3, 5]);
   });
});
