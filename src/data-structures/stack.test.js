import { describe, expect, it } from "bun:test";
import { Stack, isBalancedBrackets } from "./stack.js";

describe("Stack", () => {
   it("starts empty with size 0 and undefined peek/pop", () => {
      const stack = new Stack();

      expect(stack.isEmpty()).toBe(true);
      expect(stack.size()).toBe(0);
      expect(stack.peek()).toBeUndefined();
      expect(stack.pop()).toBeUndefined();
      expect(stack.toArray()).toEqual([]);
   });

   it("pushes, peeks, and pops items in LIFO order", () => {
      const stack = new Stack();

      expect(stack.push("first")).toBe(1);
      expect(stack.push("second")).toBe(2);
      expect(stack.push("third")).toBe(3);

      expect(stack.isEmpty()).toBe(false);
      expect(stack.size()).toBe(3);
      expect(stack.peek()).toBe("third");
      expect(stack.toArray()).toEqual(["first", "second", "third"]);

      expect(stack.pop()).toBe("third");
      expect(stack.pop()).toBe("second");
      expect(stack.peek()).toBe("first");
      expect(stack.size()).toBe(1);
      expect(stack.pop()).toBe("first");
      expect(stack.isEmpty()).toBe(true);
   });

   it("returns a defensive copy from toArray and supports clear", () => {
      const stack = new Stack();
      stack.push(10);
      stack.push(20);

      const snapshot = stack.toArray();
      snapshot.push(999);
      expect(stack.toArray()).toEqual([10, 20]);

      stack.clear();
      expect(stack.isEmpty()).toBe(true);
      expect(stack.size()).toBe(0);
      expect(stack.peek()).toBeUndefined();
   });
});

describe("isBalancedBrackets", () => {
   it("returns true for balanced bracket expressions and non-bracket text", () => {
      expect(isBalancedBrackets("")).toBe(true);
      expect(isBalancedBrackets("()[]{}")).toBe(true);
      expect(isBalancedBrackets("({[]})")).toBe(true);
      expect(isBalancedBrackets("function compute(values) { return values[0] }")).toBe(true);
   });

   it("returns false for mismatched, unclosed, or stray closing brackets", () => {
      expect(isBalancedBrackets("(")).toBe(false);
      expect(isBalancedBrackets(")")).toBe(false);
      expect(isBalancedBrackets("([)]")).toBe(false);
      expect(isBalancedBrackets("{[}")).toBe(false);
      expect(isBalancedBrackets("((())")).toBe(false);
   });

   it("throws a TypeError when given a non-string input", () => {
      expect(() => isBalancedBrackets(null)).toThrow(TypeError);
      expect(() => isBalancedBrackets(12345)).toThrow(TypeError);
   });
});
