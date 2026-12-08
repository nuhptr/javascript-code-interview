import { describe, expect, it } from "bun:test";
import { delay, promiseAll, promiseRace, retryWithBackoff } from "./promise-utilities.js";

describe("promiseAll", () => {
   it("resolves with results in the original order regardless of completion timing", async () => {
      const slowFirst = delay(35).then(() => "first");
      const fastSecond = delay(10).then(() => "second");
      const plainThird = "third";

      const resolvedResults = await promiseAll([slowFirst, fastSecond, plainThird]);
      expect(resolvedResults).toEqual(["first", "second", "third"]);
   });

   it("resolves immediately with an empty array for empty iterables", async () => {
      const resolvedResults = await promiseAll([]);
      expect(resolvedResults).toEqual([]);
   });

   it("accepts non-array iterables such as Set", async () => {
      const promiseSet = new Set([Promise.resolve(10), 20, Promise.resolve(30)]);
      const resolvedResults = await promiseAll(promiseSet);
      expect(resolvedResults).toEqual([10, 20, 30]);
   });

   it("rejects immediately with the first rejection reason", async () => {
      const fastFailure = delay(10).then(() => {
         throw new Error("first-failure");
      });
      const slowerFailure = delay(30).then(() => {
         throw new Error("second-failure");
      });

      await expect(promiseAll([Promise.resolve("ok"), slowerFailure, fastFailure])).rejects.toThrow(
         "first-failure",
      );
   });

   it("rejects with TypeError when given a non-iterable input", async () => {
      await expect(promiseAll(null)).rejects.toThrow(TypeError);
   });
});

describe("promiseRace", () => {
   it("resolves with the fastest fulfilled promise", async () => {
      const slowPromise = delay(40).then(() => "slow");
      const fastPromise = delay(10).then(() => "fast");

      const winningResult = await promiseRace([slowPromise, fastPromise]);
      expect(winningResult).toBe("fast");
   });

   it("rejects if the fastest settled promise rejects", async () => {
      const fastRejection = delay(10).then(() => {
         throw new Error("timeout-exceeded");
      });
      const slowResolution = delay(40).then(() => "late-success");

      await expect(promiseRace([slowResolution, fastRejection])).rejects.toThrow(
         "timeout-exceeded",
      );
   });

   it("resolves immediately when a non-promise value is included", async () => {
      const slowPromise = delay(30).then(() => "slow");
      const winningResult = await promiseRace([slowPromise, "instant-value"]);
      expect(winningResult).toBe("instant-value");
   });

   it("rejects with TypeError when given a non-iterable input", async () => {
      await expect(promiseRace(undefined)).rejects.toThrow(TypeError);
   });
});

describe("retryWithBackoff", () => {
   it("retries failing attempts with exponential backoff and resolves once an attempt succeeds", async () => {
      const attemptTimestamps = [];
      const recordedAttempts = [];

      const finalResult = await retryWithBackoff(
         async (attemptNumber) => {
            recordedAttempts.push(attemptNumber);
            attemptTimestamps.push(Date.now());

            if (attemptNumber < 3) {
               throw new Error(`transient-failure-${attemptNumber}`);
            }

            return "recovered-payload";
         },
         3,
         15,
      );

      expect(finalResult).toBe("recovered-payload");
      expect(recordedAttempts).toEqual([1, 2, 3]);

      const firstWaitDuration = attemptTimestamps[1] - attemptTimestamps[0];
      const secondWaitDuration = attemptTimestamps[2] - attemptTimestamps[1];
      expect(firstWaitDuration).toBeGreaterThanOrEqual(10);
      expect(secondWaitDuration).toBeGreaterThanOrEqual(20);
   });

   it("throws the last error after exhausting maxAttempts", async () => {
      let attemptCounter = 0;

      await expect(
         retryWithBackoff(
            async () => {
               attemptCounter += 1;
               throw new Error(`permanent-error-${attemptCounter}`);
            },
            3,
            5,
         ),
      ).rejects.toThrow("permanent-error-3");

      expect(attemptCounter).toBe(3);
   });

   it("validates arguments and rejects with appropriate error types", async () => {
      await expect(retryWithBackoff("invalid", 3, 10)).rejects.toThrow(TypeError);
      await expect(retryWithBackoff(async () => "ok", 0, 10)).rejects.toThrow(RangeError);
      await expect(retryWithBackoff(async () => "ok", 2, -1)).rejects.toThrow(TypeError);
   });
});
