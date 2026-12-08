import { describe, expect, it } from "bun:test";
import { deepClone } from "./deep-clone.js";

describe("deepClone", () => {
   it("returns primitives, null, and undefined unchanged", () => {
      const sampleSymbol = Symbol("token");

      expect(deepClone(42)).toBe(42);
      expect(deepClone("hello")).toBe("hello");
      expect(deepClone(true)).toBe(true);
      expect(deepClone(null)).toBeNull();
      expect(deepClone(undefined)).toBeUndefined();
      expect(deepClone(sampleSymbol)).toBe(sampleSymbol);
      expect(deepClone(100n)).toBe(100n);
   });

   it("deeply clones nested plain objects and arrays without sharing references", () => {
      const originalProfile = {
         username: "adi",
         scores: [10, 20, { bonus: 5 }],
         preferences: {
            theme: "dark",
            notifications: { email: true },
         },
      };

      const clonedProfile = deepClone(originalProfile);

      expect(clonedProfile).toEqual(originalProfile);
      expect(clonedProfile).not.toBe(originalProfile);
      expect(clonedProfile.scores).not.toBe(originalProfile.scores);
      expect(clonedProfile.scores[2]).not.toBe(originalProfile.scores[2]);
      expect(clonedProfile.preferences.notifications).not.toBe(
         originalProfile.preferences.notifications,
      );

      clonedProfile.scores[2].bonus = 99;
      clonedProfile.preferences.notifications.email = false;

      expect(originalProfile.scores[2].bonus).toBe(5);
      expect(originalProfile.preferences.notifications.email).toBe(true);
   });

   it("clones Date and RegExp instances accurately", () => {
      const originalDate = new Date("2026-01-15T08:30:00.000Z");
      const originalRegExp = /interview-\d+/gi;
      originalRegExp.lastIndex = 4;

      const clonedDate = deepClone(originalDate);
      const clonedRegExp = deepClone(originalRegExp);

      expect(clonedDate).toBeInstanceOf(Date);
      expect(clonedDate).not.toBe(originalDate);
      expect(clonedDate.getTime()).toBe(originalDate.getTime());

      expect(clonedRegExp).toBeInstanceOf(RegExp);
      expect(clonedRegExp).not.toBe(originalRegExp);
      expect(clonedRegExp.source).toBe(originalRegExp.source);
      expect(clonedRegExp.flags).toBe(originalRegExp.flags);
      expect(clonedRegExp.lastIndex).toBe(4);
   });

   it("clones Map and Set collections including nested object entries", () => {
      const keyObject = { identifier: 1 };
      const originalMap = new Map([
         ["config", { retries: 3 }],
         [keyObject, { active: true }],
      ]);
      const originalSet = new Set([{ tag: "js" }, "algorithms"]);

      const clonedMap = deepClone(originalMap);
      const clonedSet = deepClone(originalSet);

      expect(clonedMap).toBeInstanceOf(Map);
      expect(clonedMap).not.toBe(originalMap);
      expect(clonedMap.get("config")).toEqual({ retries: 3 });
      expect(clonedMap.get("config")).not.toBe(originalMap.get("config"));
      expect(clonedMap.size).toBe(2);

      expect(clonedSet).toBeInstanceOf(Set);
      expect(clonedSet).not.toBe(originalSet);
      expect(clonedSet.size).toBe(2);
      expect(clonedSet.has("algorithms")).toBe(true);

      const originalSetObject = Array.from(originalSet)[0];
      const clonedSetObject = Array.from(clonedSet)[0];
      expect(clonedSetObject).toEqual(originalSetObject);
      expect(clonedSetObject).not.toBe(originalSetObject);
   });

   it("handles circular references without infinite recursion", () => {
      const circularNode = { name: "root", children: [] };
      circularNode.selfReference = circularNode;
      circularNode.children.push(circularNode);

      const clonedNode = deepClone(circularNode);

      expect(clonedNode).not.toBe(circularNode);
      expect(clonedNode.name).toBe("root");
      expect(clonedNode.selfReference).toBe(clonedNode);
      expect(clonedNode.children[0]).toBe(clonedNode);
   });

   it("preserves enumerable symbol properties on objects", () => {
      const metadataSymbol = Symbol("metadata");
      const sourceRecord = {
         title: "Pattern",
         [metadataSymbol]: { version: 2 },
      };

      const clonedRecord = deepClone(sourceRecord);

      expect(clonedRecord[metadataSymbol]).toEqual({ version: 2 });
      expect(clonedRecord[metadataSymbol]).not.toBe(sourceRecord[metadataSymbol]);
   });
});
