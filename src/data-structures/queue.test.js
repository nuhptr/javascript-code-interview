import { describe, expect, it } from "bun:test";
import { Queue } from "./queue.js";

describe("Queue", () => {
   it("starts empty with size 0 and undefined peek/dequeue", () => {
      const queue = new Queue();

      expect(queue.isEmpty()).toBe(true);
      expect(queue.size()).toBe(0);
      expect(queue.peek()).toBeUndefined();
      expect(queue.dequeue()).toBeUndefined();
      expect(queue.toArray()).toEqual([]);
   });

   it("enqueues, peeks, and dequeues items in FIFO order", () => {
      const queue = new Queue();

      expect(queue.enqueue("alpha")).toBe(1);
      expect(queue.enqueue("beta")).toBe(2);
      expect(queue.enqueue("gamma")).toBe(3);

      expect(queue.isEmpty()).toBe(false);
      expect(queue.size()).toBe(3);
      expect(queue.peek()).toBe("alpha");
      expect(queue.toArray()).toEqual(["alpha", "beta", "gamma"]);

      expect(queue.dequeue()).toBe("alpha");
      expect(queue.peek()).toBe("beta");
      expect(queue.size()).toBe(2);
      expect(queue.toArray()).toEqual(["beta", "gamma"]);

      expect(queue.dequeue()).toBe("beta");
      expect(queue.dequeue()).toBe("gamma");
      expect(queue.isEmpty()).toBe(true);
      expect(queue.dequeue()).toBeUndefined();
   });

   it("handles interleaved enqueue/dequeue cycles and clear cleanly", () => {
      const queue = new Queue();

      for (let iteration = 1; iteration <= 100; iteration += 1) {
         queue.enqueue(iteration);
      }

      for (let expectedValue = 1; expectedValue <= 50; expectedValue += 1) {
         expect(queue.dequeue()).toBe(expectedValue);
      }

      expect(queue.size()).toBe(50);
      expect(queue.peek()).toBe(51);

      queue.enqueue(101);
      expect(queue.size()).toBe(51);

      queue.clear();
      expect(queue.isEmpty()).toBe(true);
      expect(queue.size()).toBe(0);
      expect(queue.toArray()).toEqual([]);

      queue.enqueue("restarted");
      expect(queue.peek()).toBe("restarted");
      expect(queue.size()).toBe(1);
   });
});
