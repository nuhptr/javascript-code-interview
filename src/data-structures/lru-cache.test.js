import { describe, expect, it } from "bun:test";
import { LruCache } from "./lru-cache.js";

describe("LruCache", () => {
   it("throws RangeError for non-positive or non-integer capacities", () => {
      expect(() => new LruCache(0)).toThrow(RangeError);
      expect(() => new LruCache(-3)).toThrow(RangeError);
      expect(() => new LruCache(2.5)).toThrow(RangeError);
      expect(() => new LruCache(Number.NaN)).toThrow(RangeError);
   });

   it("stores, retrieves, and evicts the least recently used entry", () => {
      const cache = new LruCache(2);

      cache.put("first", 100);
      cache.put("second", 200);
      expect(cache.size()).toBe(2);
      expect(cache.has("first")).toBe(true);

      // Mengakses "first" memperbarui urutan keterbaruannya, sehingga "second" menjadi entri LRU.
      expect(cache.get("first")).toBe(100);

      cache.put("third", 300);
      expect(cache.size()).toBe(2);
      expect(cache.has("second")).toBe(false);
      expect(cache.get("second")).toBeUndefined();
      expect(cache.get("first")).toBe(100);
      expect(cache.get("third")).toBe(300);
   });

   it("updates existing keys without evicting and refreshes their recency", () => {
      const cache = new LruCache(2);

      cache.put("alpha", 1);
      cache.put("beta", 2);
      cache.put("alpha", 10);

      expect(cache.size()).toBe(2);
      expect(cache.get("alpha")).toBe(10);

      cache.put("gamma", 3);
      expect(cache.has("beta")).toBe(false);
      expect(cache.has("alpha")).toBe(true);
      expect(cache.has("gamma")).toBe(true);
   });

   it("handles capacity of 1 and clear cleanly", () => {
      const cache = new LruCache(1);

      cache.put("onlyKey", "initialValue");
      expect(cache.get("onlyKey")).toBe("initialValue");

      cache.put("replacementKey", "newValue");
      expect(cache.has("onlyKey")).toBe(false);
      expect(cache.get("replacementKey")).toBe("newValue");

      cache.clear();
      expect(cache.size()).toBe(0);
      expect(cache.has("replacementKey")).toBe(false);
      expect(cache.get("replacementKey")).toBeUndefined();
   });
});
