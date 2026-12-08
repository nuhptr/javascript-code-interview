import { describe, expect, it } from "bun:test";
import { curry, memoize } from "./memoize-curry.js";

describe("memoize", () => {
   it("caches computed results for repeated calls with identical arguments", () => {
      let executionCount = 0;
      const expensiveMultiply = memoize((firstNumber, secondNumber) => {
         executionCount += 1;
         return firstNumber * secondNumber;
      });

      expect(expensiveMultiply(6, 7)).toBe(42);
      expect(expensiveMultiply(6, 7)).toBe(42);
      expect(expensiveMultiply(3, 4)).toBe(12);
      expect(expensiveMultiply(3, 4)).toBe(12);

      expect(executionCount).toBe(2);
      expect(expensiveMultiply.cache.size).toBe(2);
   });

   it("caches falsy and undefined return values accurately", () => {
      let executionCount = 0;
      const lookupOptionalValue = memoize((lookupKey) => {
         executionCount += 1;
         if (lookupKey === "missing") {
            return undefined;
         }
         return 0;
      });

      expect(lookupOptionalValue("missing")).toBeUndefined();
      expect(lookupOptionalValue("missing")).toBeUndefined();
      expect(lookupOptionalValue("zero")).toBe(0);
      expect(lookupOptionalValue("zero")).toBe(0);

      expect(executionCount).toBe(2);
   });

   it("supports a custom keyResolver function and cache clearing", () => {
      let executionCount = 0;
      const formatUserLabel = memoize(
         (userRecord) => {
            executionCount += 1;
            return `${userRecord.firstName} ${userRecord.lastName}`;
         },
         (userRecord) => userRecord.userId,
      );

      expect(formatUserLabel({ userId: 101, firstName: "Adi", lastName: "Nugraha" })).toBe(
         "Adi Nugraha",
      );
      expect(formatUserLabel({ userId: 101, firstName: "Ignored", lastName: "Name" })).toBe(
         "Adi Nugraha",
      );
      expect(executionCount).toBe(1);

      formatUserLabel.clearCache();
      expect(formatUserLabel.cache.size).toBe(0);

      expect(formatUserLabel({ userId: 101, firstName: "Updated", lastName: "Name" })).toBe(
         "Updated Name",
      );
      expect(executionCount).toBe(2);
   });

   it("preserves `this` context when called as an object method", () => {
      const calculator = {
         multiplier: 10,
         scale: memoize(function scaleNumber(inputNumber) {
            return inputNumber * this.multiplier;
         }),
      };

      expect(calculator.scale(5)).toBe(50);
      expect(calculator.scale(5)).toBe(50);
   });

   it("throws TypeError for invalid inputs", () => {
      expect(() => memoize("not-a-function")).toThrow(TypeError);
      expect(() => memoize(() => 1, "not-a-resolver")).toThrow(TypeError);
   });
});

describe("curry", () => {
   it("supports single-argument, partial, and full invocations", () => {
      const sumThreeNumbers = (firstNumber, secondNumber, thirdNumber) =>
         firstNumber + secondNumber + thirdNumber;
      const curriedSum = curry(sumThreeNumbers);

      expect(curriedSum(1)(2)(3)).toBe(6);
      expect(curriedSum(1, 2)(3)).toBe(6);
      expect(curriedSum(1)(2, 3)).toBe(6);
      expect(curriedSum(1, 2, 3)).toBe(6);
   });

   it("produces reusable partial functions without mutating accumulated arguments", () => {
      const formatLogMessage = (severityLevel, moduleName, messageText) =>
         `[${severityLevel}] ${moduleName}: ${messageText}`;
      const curriedLogger = curry(formatLogMessage);
      const errorLogger = curriedLogger("ERROR");
      const authErrorLogger = errorLogger("AuthService");

      expect(authErrorLogger("Invalid token")).toBe("[ERROR] AuthService: Invalid token");
      expect(authErrorLogger("Session expired")).toBe("[ERROR] AuthService: Session expired");
      expect(errorLogger("BillingService", "Payment declined")).toBe(
         "[ERROR] BillingService: Payment declined",
      );
   });

   it("handles zero-argument functions immediately", () => {
      const getConstant = curry(() => "constant-value");
      expect(getConstant()).toBe("constant-value");
   });

   it("throws TypeError when targetFunction is not a function", () => {
      expect(() => curry(123)).toThrow(TypeError);
   });
});
