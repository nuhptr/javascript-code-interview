import { describe, expect, it } from "bun:test";
import {
   DEFAULT_FIZZ_BUZZ_RULES,
   evaluateFizzBuzzNumber,
   generateFizzBuzzSequence,
} from "./fizz-buzz.js";

describe("fizz-buzz algorithms", () => {
   describe("evaluateFizzBuzzNumber", () => {
      it("evaluates multiples of 3, 5, 15, and non-multiples using default rules", () => {
         expect(evaluateFizzBuzzNumber(1)).toBe(1);
         expect(evaluateFizzBuzzNumber(3)).toBe("Fizz");
         expect(evaluateFizzBuzzNumber(5)).toBe("Buzz");
         expect(evaluateFizzBuzzNumber(15)).toBe("FizzBuzz");
         expect(evaluateFizzBuzzNumber(30)).toBe("FizzBuzz");
         expect(evaluateFizzBuzzNumber(7)).toBe(7);
      });

      it("supports custom rules following the Open/Closed Principle", () => {
         const extendedRules = [...DEFAULT_FIZZ_BUZZ_RULES, { divisor: 7, label: "Bazz" }];

         expect(evaluateFizzBuzzNumber(7, extendedRules)).toBe("Bazz");
         expect(evaluateFizzBuzzNumber(21, extendedRules)).toBe("FizzBazz");
         expect(evaluateFizzBuzzNumber(105, extendedRules)).toBe("FizzBuzzBazz");
      });
   });

   describe("generateFizzBuzzSequence", () => {
      it("generates the classic sequence from 1 to 15", () => {
         expect(generateFizzBuzzSequence(15)).toEqual([
            1,
            2,
            "Fizz",
            4,
            "Buzz",
            "Fizz",
            7,
            8,
            "Fizz",
            "Buzz",
            11,
            "Fizz",
            13,
            14,
            "FizzBuzz",
         ]);
      });

      it("returns an empty array when upperLimit is less than 1", () => {
         expect(generateFizzBuzzSequence(0)).toEqual([]);
         expect(generateFizzBuzzSequence(-3)).toEqual([]);
      });
   });
});
