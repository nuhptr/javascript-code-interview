import { describe, expect, it } from "bun:test";
import { debounce, throttle } from "./debounce-throttle.js";

/**
 * Fungsi bantu untuk menunggu selama jumlah milidetik tertentu pada pengujian asinkron.
 *
 * @param {number} durationMilliseconds - Durasi tunggu dalam milidetik.
 * @returns {Promise<void>}
 */
function waitMilliseconds(durationMilliseconds) {
   return new Promise((resolve) => {
      setTimeout(resolve, durationMilliseconds);
   });
}

describe("debounce", () => {
   it("invokes the callback only once with the latest arguments after the delay", async () => {
      const recordedArguments = [];
      const debouncedRecorder = debounce((queryText) => {
         recordedArguments.push(queryText);
      }, 30);

      debouncedRecorder("j");
      debouncedRecorder("ja");
      debouncedRecorder("jav");
      debouncedRecorder("javascript");

      expect(recordedArguments).toEqual([]);

      await waitMilliseconds(50);

      expect(recordedArguments).toEqual(["javascript"]);
   });

   it("resets the delay timer when called again before the previous delay expires", async () => {
      let invocationCount = 0;
      const debouncedIncrement = debounce(() => {
         invocationCount += 1;
      }, 40);

      debouncedIncrement();
      await waitMilliseconds(20);
      debouncedIncrement();
      await waitMilliseconds(20);

      expect(invocationCount).toBe(0);

      await waitMilliseconds(35);
      expect(invocationCount).toBe(1);
   });

   it("cancels a pending invocation when cancel() is called", async () => {
      let invocationCount = 0;
      const debouncedIncrement = debounce(() => {
         invocationCount += 1;
      }, 30);

      debouncedIncrement();
      debouncedIncrement.cancel();

      await waitMilliseconds(50);
      expect(invocationCount).toBe(0);
   });

   it("preserves the `this` context of the caller", async () => {
      const searchBox = {
         prefix: "query:",
         lastResult: "",
         handleInput: debounce(function recordPrefixedQuery(searchTerm) {
            this.lastResult = `${this.prefix}${searchTerm}`;
         }, 20),
      };

      searchBox.handleInput("debounce");
      await waitMilliseconds(40);

      expect(searchBox.lastResult).toBe("query:debounce");
   });

   it("throws TypeError for invalid arguments", () => {
      expect(() => debounce("not-a-function", 20)).toThrow(TypeError);
      expect(() => debounce(() => {}, -10)).toThrow(TypeError);
      expect(() => debounce(() => {}, Number.NaN)).toThrow(TypeError);
   });
});

describe("throttle", () => {
   it("executes immediately on the first call and ignores calls within the interval", async () => {
      const recordedValues = [];
      const throttledRecorder = throttle((eventLabel) => {
         recordedValues.push(eventLabel);
         return eventLabel;
      }, 40);

      expect(throttledRecorder("first")).toBe("first");
      expect(throttledRecorder("second")).toBeUndefined();
      expect(throttledRecorder("third")).toBeUndefined();

      expect(recordedValues).toEqual(["first"]);

      await waitMilliseconds(50);

      expect(throttledRecorder("fourth")).toBe("fourth");
      expect(recordedValues).toEqual(["first", "fourth"]);
   });

   it("preserves the `this` context when invoked", () => {
      const scrollTracker = {
         offset: 100,
         recordPosition: throttle(function computeOffset(deltaPixels) {
            return this.offset + deltaPixels;
         }, 30),
      };

      expect(scrollTracker.recordPosition(25)).toBe(125);
      expect(scrollTracker.recordPosition(50)).toBeUndefined();
   });

   it("throws TypeError for invalid arguments", () => {
      expect(() => throttle(null, 20)).toThrow(TypeError);
      expect(() => throttle(() => {}, -5)).toThrow(TypeError);
      expect(() => throttle(() => {}, Number.NaN)).toThrow(TypeError);
   });
});
