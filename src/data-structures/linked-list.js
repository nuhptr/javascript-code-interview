import Comparator from "../utils/comparator.js";

/**
 * Merepresentasikan satu node dalam singly linked list yang menyimpan sebuah nilai
 * serta referensi ke node berikutnya dalam urutan.
 */
export class LinkedListNode {
   /**
    * Membuat instance LinkedListNode dengan nilai tertentu dan pointer next opsional.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {any} value - Data yang disimpan di dalam node ini.
    * @param {LinkedListNode | null} [nextNode=null] - Referensi ke node berikutnya.
    */
   constructor(value, nextNode = null) {
      this.value = value;
      this.next = nextNode;
   }
}

/**
 * Struktur data singly linked list yang mendukung penyisipan head/tail dalam O(1)
 * serta logika perbandingan yang diinjeksikan untuk mencari dan menghapus nilai.
 */
export class LinkedList {
   /**
    * Menginisialisasi LinkedList kosong dengan Comparator yang dapat diinjeksikan
    * (Dependency Inversion Principle) untuk pemeriksaan kesamaan nilai.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {Comparator} [comparator=new Comparator()] - Comparator yang digunakan untuk mencocokkan nilai node.
    */
   constructor(comparator = new Comparator()) {
      this.head = null;
      this.tail = null;
      this.length = 0;
      this.comparator = comparator;
   }

   /**
    * Menyisipkan node baru berisi `value` di bagian awal list.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {any} value - Nilai yang akan ditambahkan di awal list.
    * @returns {LinkedList} Instance LinkedList saat ini untuk method chaining.
    */
   prepend(value) {
      const newNode = new LinkedListNode(value, this.head);
      this.head = newNode;

      if (!this.tail) {
         this.tail = newNode;
      }

      this.length += 1;
      return this;
   }

   /**
    * Menyisipkan node baru berisi `value` di bagian akhir list.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {any} value - Nilai yang akan ditambahkan di akhir list.
    * @returns {LinkedList} Instance LinkedList saat ini untuk method chaining.
    */
   append(value) {
      const newNode = new LinkedListNode(value);

      if (!this.head) {
         this.head = newNode;
         this.tail = newNode;
         this.length += 1;
         return this;
      }

      this.tail.next = newNode;
      this.tail = newNode;
      this.length += 1;
      return this;
   }

   /**
    * Mencari secara berurutan node pertama yang nilainya cocok dengan `targetValue`
    * berdasarkan Comparator yang diinjeksikan.
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(1)
    *
    * @param {any} targetValue - Nilai yang dicari.
    * @returns {LinkedListNode | null} Node pertama yang cocok, atau `null` jika tidak ditemukan.
    */
   find(targetValue) {
      let currentNode = this.head;

      while (currentNode) {
         if (this.comparator.equal(currentNode.value, targetValue)) {
            return currentNode;
         }

         currentNode = currentNode.next;
      }

      return null;
   }

   /**
    * Menghapus dan mengembalikan node pertama yang nilainya cocok dengan `targetValue`
    * berdasarkan Comparator yang diinjeksikan.
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(1)
    *
    * @param {any} targetValue - Nilai yang akan dihapus dari list.
    * @returns {LinkedListNode | null} Node yang dihapus, atau `null` jika tidak ada yang cocok.
    */
   delete(targetValue) {
      if (!this.head) {
         return null;
      }

      if (this.comparator.equal(this.head.value, targetValue)) {
         const deletedNode = this.head;
         this.head = this.head.next;
         deletedNode.next = null;

         if (!this.head) {
            this.tail = null;
         }

         this.length -= 1;
         return deletedNode;
      }

      let previousNode = this.head;
      let currentNode = this.head.next;

      while (currentNode) {
         if (this.comparator.equal(currentNode.value, targetValue)) {
            previousNode.next = currentNode.next;

            if (currentNode === this.tail) {
               this.tail = previousNode;
            }

            currentNode.next = null;
            this.length -= 1;
            return currentNode;
         }

         previousNode = currentNode;
         currentNode = currentNode.next;
      }

      return null;
   }

   /**
    * Membalikkan urutan seluruh node di dalam linked list secara in-place.
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(1)
    *
    * @returns {LinkedList} Instance LinkedList saat ini setelah dibalik.
    */
   reverse() {
      let previousNode = null;
      let currentNode = this.head;
      this.tail = this.head;

      while (currentNode) {
         const nextNode = currentNode.next;
         currentNode.next = previousNode;
         previousNode = currentNode;
         currentNode = nextNode;
      }

      this.head = previousNode;
      return this;
   }

   /**
    * Mengumpulkan seluruh nilai node dari head hingga tail ke dalam array JavaScript biasa.
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(n)
    *
    * @returns {Array<any>} Array berisi nilai-nilai sesuai urutan list.
    */
   toArray() {
      const values = [];
      let currentNode = this.head;

      while (currentNode) {
         values.push(currentNode.value);
         currentNode = currentNode.next;
      }

      return values;
   }

   /**
    * Mengembalikan jumlah node yang tersimpan di dalam list saat ini.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {number} Jumlah node saat ini.
    */
   size() {
      return this.length;
   }

   /**
    * Memeriksa apakah linked list tidak memiliki node sama sekali.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {boolean} `true` jika list kosong, selain itu `false`.
    */
   isEmpty() {
      return this.length === 0;
   }
}
