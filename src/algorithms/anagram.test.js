import { describe, expect, it } from "bun:test";
import { areAnagrams, groupAnagrams } from "./anagram.js";

describe("anagram algorithms", () => {
   describe("areAnagrams", () => {
      it("returns true for valid anagram pairs", () => {
         expect(areAnagrams("listen", "silent")).toBe(true);
         expect(areAnagrams("anagram", "nagaram")).toBe(true);
         expect(areAnagrams("", "")).toBe(true);
      });

      it("returns false for strings with different lengths or character frequencies", () => {
         expect(areAnagrams("rat", "car")).toBe(false);
         expect(areAnagrams("hello", "helloo")).toBe(false);
         expect(areAnagrams("aabb", "abbb")).toBe(false);
      });
   });

   describe("groupAnagrams", () => {
      it("groups words into matching anagram buckets", () => {
         const grouped = groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);
         expect(grouped).toEqual([["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]);
      });

      it("handles empty input and single-word arrays", () => {
         expect(groupAnagrams([])).toEqual([]);
         expect(groupAnagrams(["solo"])).toEqual([["solo"]]);
      });
   });
});
