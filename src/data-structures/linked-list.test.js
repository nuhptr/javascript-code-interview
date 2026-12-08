import { describe, expect, it } from "bun:test";
import Comparator from "../utils/comparator.js";
import { LinkedList, LinkedListNode } from "./linked-list.js";

describe("LinkedList", () => {
   it("initializes empty and supports prepend and append", () => {
      const list = new LinkedList();

      expect(list.isEmpty()).toBe(true);
      expect(list.size()).toBe(0);
      expect(list.toArray()).toEqual([]);

      list.append(20).append(30).prepend(10);

      expect(list.isEmpty()).toBe(false);
      expect(list.size()).toBe(3);
      expect(list.head).toBeInstanceOf(LinkedListNode);
      expect(list.head.value).toBe(10);
      expect(list.tail.value).toBe(30);
      expect(list.toArray()).toEqual([10, 20, 30]);
   });

   it("finds and deletes primitive values across head, middle, tail, and single-node lists", () => {
      const list = new LinkedList();
      list.append(1).append(2).append(3).append(4);

      const foundNode = list.find(3);
      expect(foundNode).not.toBeNull();
      expect(foundNode.value).toBe(3);
      expect(list.find(99)).toBeNull();

      expect(list.delete(1).value).toBe(1);
      expect(list.head.value).toBe(2);
      expect(list.toArray()).toEqual([2, 3, 4]);

      expect(list.delete(3).value).toBe(3);
      expect(list.toArray()).toEqual([2, 4]);

      expect(list.delete(4).value).toBe(4);
      expect(list.tail.value).toBe(2);
      expect(list.toArray()).toEqual([2]);

      expect(list.delete(42)).toBeNull();

      expect(list.delete(2).value).toBe(2);
      expect(list.isEmpty()).toBe(true);
      expect(list.head).toBeNull();
      expect(list.tail).toBeNull();
      expect(list.delete(2)).toBeNull();
   });

   it("reverses nodes in-place including empty and single-element lists", () => {
      const emptyList = new LinkedList();
      emptyList.reverse();
      expect(emptyList.toArray()).toEqual([]);

      const singleList = new LinkedList();
      singleList.prepend("only");
      singleList.reverse();
      expect(singleList.toArray()).toEqual(["only"]);
      expect(singleList.head.value).toBe("only");
      expect(singleList.tail.value).toBe("only");

      const multiList = new LinkedList();
      multiList.append("first").append("second").append("third");
      multiList.reverse();

      expect(multiList.toArray()).toEqual(["third", "second", "first"]);
      expect(multiList.head.value).toBe("third");
      expect(multiList.tail.value).toBe("first");
      expect(multiList.tail.next).toBeNull();
   });

   it("supports custom objects via an injected Comparator", () => {
      const userComparator = new Comparator((firstUser, secondUser) => {
         if (firstUser.id === secondUser.id) {
            return 0;
         }

         return firstUser.id < secondUser.id ? -1 : 1;
      });

      const userList = new LinkedList(userComparator);
      userList
         .append({ id: 1, name: "Alice" })
         .append({ id: 2, name: "Bob" })
         .append({ id: 3, name: "Charlie" });

      const foundUserNode = userList.find({ id: 2 });
      expect(foundUserNode).not.toBeNull();
      expect(foundUserNode.value).toEqual({ id: 2, name: "Bob" });

      const deletedUserNode = userList.delete({ id: 2 });
      expect(deletedUserNode).not.toBeNull();
      expect(deletedUserNode.value.name).toBe("Bob");
      expect(userList.size()).toBe(2);
      expect(userList.toArray()).toEqual([
         { id: 1, name: "Alice" },
         { id: 3, name: "Charlie" },
      ]);
   });
});
