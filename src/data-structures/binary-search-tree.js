import Comparator from "../utils/comparator.js";
import { Queue } from "./queue.js";

/**
 * Merepresentasikan satu node di dalam Binary Search Tree yang menyimpan sebuah nilai
 * beserta referensi ke subtree anak kiri dan anak kanan.
 */
export class BinarySearchTreeNode {
   /**
    * Membuat instance BinarySearchTreeNode dengan anak kiri dan kanan bernilai null.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {any} value - Data yang disimpan di dalam node pohon ini.
    */
   constructor(value) {
      this.value = value;
      this.left = null;
      this.right = null;
   }
}

/**
 * Struktur data Binary Search Tree (BST) yang mendukung penyisipan terurut,
 * pencarian keanggotaan, pencarian nilai ekstremum, serta penelusuran depth-first dan breadth-first.
 * Mengandalkan Comparator yang diinjeksikan agar terpisah dari tipe data konkret.
 */
export class BinarySearchTree {
   /**
    * Menginisialisasi BinarySearchTree kosong dengan Comparator opsional.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {Comparator} [comparator=new Comparator()] - Comparator untuk menentukan urutan node.
    */
   constructor(comparator = new Comparator()) {
      this.root = null;
      this.comparator = comparator;
   }

   /**
    * Menyisipkan nilai ke posisi terurut yang sesuai di dalam pohon.
    * Nilai duplikat (ketika `comparator.equal` bernilai true) diabaikan untuk menjaga semantik himpunan.
    *
    * Kompleksitas waktu: O(h), dengan h adalah tinggi pohon (O(log n) seimbang, O(n) miring).
    * Kompleksitas ruang: O(1)
    *
    * @param {any} value - Nilai yang akan disisipkan.
    * @returns {BinarySearchTree} Instance BinarySearchTree saat ini untuk method chaining.
    */
   insert(value) {
      const newNode = new BinarySearchTreeNode(value);

      if (!this.root) {
         this.root = newNode;
         return this;
      }

      let currentNode = this.root;

      while (currentNode) {
         if (this.comparator.equal(value, currentNode.value)) {
            return this;
         }

         if (this.comparator.lessThan(value, currentNode.value)) {
            if (!currentNode.left) {
               currentNode.left = newNode;
               return this;
            }

            currentNode = currentNode.left;
         } else {
            if (!currentNode.right) {
               currentNode.right = newNode;
               return this;
            }

            currentNode = currentNode.right;
         }
      }

      return this;
   }

   /**
    * Memeriksa apakah `targetValue` ada di dalam pohon.
    *
    * Kompleksitas waktu: O(h), dengan h adalah tinggi pohon (O(log n) seimbang, O(n) miring).
    * Kompleksitas ruang: O(1)
    *
    * @param {any} targetValue - Nilai yang dicari.
    * @returns {boolean} `true` jika ditemukan, selain itu `false`.
    */
   contains(targetValue) {
      let currentNode = this.root;

      while (currentNode) {
         if (this.comparator.equal(targetValue, currentNode.value)) {
            return true;
         }

         if (this.comparator.lessThan(targetValue, currentNode.value)) {
            currentNode = currentNode.left;
         } else {
            currentNode = currentNode.right;
         }
      }

      return false;
   }

   /**
    * Mengambil nilai terkecil di dalam pohon dengan menelusuri cabang paling kiri.
    * Mengembalikan `null` saat pohon kosong.
    *
    * Kompleksitas waktu: O(h), dengan h adalah tinggi pohon.
    * Kompleksitas ruang: O(1)
    *
    * @returns {any | null} Nilai minimum, atau `null` jika pohon kosong.
    */
   findMinimum() {
      if (!this.root) {
         return null;
      }

      let currentNode = this.root;

      while (currentNode.left) {
         currentNode = currentNode.left;
      }

      return currentNode.value;
   }

   /**
    * Mengambil nilai terbesar di dalam pohon dengan menelusuri cabang paling kanan.
    * Mengembalikan `null` saat pohon kosong.
    *
    * Kompleksitas waktu: O(h), dengan h adalah tinggi pohon.
    * Kompleksitas ruang: O(1)
    *
    * @returns {any | null} Nilai maksimum, atau `null` jika pohon kosong.
    */
   findMaximum() {
      if (!this.root) {
         return null;
      }

      let currentNode = this.root;

      while (currentNode.right) {
         currentNode = currentNode.right;
      }

      return currentNode.value;
   }

   /**
    * Menelusuri pohon dengan urutan Kiri -> Akar -> Kanan sehingga menghasilkan nilai
    * yang terurut menaik sesuai Comparator yang diinjeksikan.
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(n) untuk array keluaran dan call stack rekursi.
    *
    * @returns {Array<any>} Daftar nilai yang dikunjungi secara in-order.
    */
   inOrderTraversal() {
      const visitedValues = [];

      /**
       * Mengunjungi subtree secara rekursif dengan urutan Kiri -> Akar -> Kanan.
       *
       * @param {BinarySearchTreeNode | null} currentNode
       * @returns {void}
       */
      const traverseNode = (currentNode) => {
         if (!currentNode) {
            return;
         }

         traverseNode(currentNode.left);
         visitedValues.push(currentNode.value);
         traverseNode(currentNode.right);
      };

      traverseNode(this.root);
      return visitedValues;
   }

   /**
    * Menelusuri pohon dengan urutan Akar -> Kiri -> Kanan, berguna untuk menyalin
    * atau melakukan serialisasi struktur pohon.
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(n) untuk array keluaran dan call stack rekursi.
    *
    * @returns {Array<any>} Daftar nilai yang dikunjungi secara pre-order.
    */
   preOrderTraversal() {
      const visitedValues = [];

      /**
       * Mengunjungi subtree secara rekursif dengan urutan Akar -> Kiri -> Kanan.
       *
       * @param {BinarySearchTreeNode | null} currentNode
       * @returns {void}
       */
      const traverseNode = (currentNode) => {
         if (!currentNode) {
            return;
         }

         visitedValues.push(currentNode.value);
         traverseNode(currentNode.left);
         traverseNode(currentNode.right);
      };

      traverseNode(this.root);
      return visitedValues;
   }

   /**
    * Menelusuri pohon dengan urutan Kiri -> Kanan -> Akar, berguna untuk menghapus
    * node dari bawah ke atas atau mengevaluasi pohon ekspresi.
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(n) untuk array keluaran dan call stack rekursi.
    *
    * @returns {Array<any>} Daftar nilai yang dikunjungi secara post-order.
    */
   postOrderTraversal() {
      const visitedValues = [];

      /**
       * Mengunjungi subtree secara rekursif dengan urutan Kiri -> Kanan -> Akar.
       *
       * @param {BinarySearchTreeNode | null} currentNode
       * @returns {void}
       */
      const traverseNode = (currentNode) => {
         if (!currentNode) {
            return;
         }

         traverseNode(currentNode.left);
         traverseNode(currentNode.right);
         visitedValues.push(currentNode.value);
      };

      traverseNode(this.root);
      return visitedValues;
   }

   /**
    * Menelusuri pohon secara breadth-first (tingkat demi tingkat dari atas ke bawah, kiri ke kanan)
    * menggunakan Queue dengan kompleksitas O(1).
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(n)
    *
    * @returns {Array<any>} Daftar nilai yang dikunjungi secara level-order.
    */
   levelOrderTraversal() {
      if (!this.root) {
         return [];
      }

      const visitedValues = [];
      const traversalQueue = new Queue();
      traversalQueue.enqueue(this.root);

      while (!traversalQueue.isEmpty()) {
         const currentNode = traversalQueue.dequeue();
         visitedValues.push(currentNode.value);

         if (currentNode.left) {
            traversalQueue.enqueue(currentNode.left);
         }

         if (currentNode.right) {
            traversalQueue.enqueue(currentNode.right);
         }
      }

      return visitedValues;
   }
}
