/**
 * Struktur data antrean First-In, First-Out (FIFO) yang digunakan untuk breadth-first search,
 * penjadwalan tugas, rate limiting, dan buffering event.
 * Menggunakan Map dengan indeks head/tail yang bergeser agar operasi enqueue dan dequeue berjalan dalam waktu O(1).
 */
export class Queue {
   /**
    * Menginisialisasi Queue kosong dengan penyimpanan Map terindeks O(1).
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    */
   constructor() {
      this.storage = new Map();
      this.headIndex = 0;
      this.tailIndex = 0;
   }

   /**
    * Menambahkan elemen ke bagian belakang antrean.
    *
    * Kompleksitas waktu: O(1) amortized
    * Kompleksitas ruang: O(1)
    *
    * @param {any} item - Elemen yang akan dimasukkan ke antrean.
    * @returns {number} Jumlah elemen terbaru di dalam antrean.
    */
   enqueue(item) {
      this.storage.set(this.tailIndex, item);
      this.tailIndex += 1;
      return this.size();
   }

   /**
    * Menghapus dan mengembalikan elemen paling depan dari antrean.
    * Mengembalikan `undefined` saat antrean kosong dan mereset indeks ketika antrean habis.
    *
    * Kompleksitas waktu: O(1) amortized
    * Kompleksitas ruang: O(1)
    *
    * @returns {any} Elemen paling depan yang dihapus, atau `undefined` jika kosong.
    */
   dequeue() {
      if (this.isEmpty()) {
         return undefined;
      }

      const frontItem = this.storage.get(this.headIndex);
      this.storage.delete(this.headIndex);
      this.headIndex += 1;

      if (this.headIndex === this.tailIndex) {
         this.headIndex = 0;
         this.tailIndex = 0;
      }

      return frontItem;
   }

   /**
    * Melihat elemen paling depan antrean tanpa menghapusnya.
    * Mengembalikan `undefined` saat antrean kosong.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {any} Elemen paling depan, atau `undefined` jika kosong.
    */
   peek() {
      if (this.isEmpty()) {
         return undefined;
      }

      return this.storage.get(this.headIndex);
   }

   /**
    * Memeriksa apakah antrean saat ini tidak memiliki elemen sama sekali.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {boolean} `true` jika antrean kosong, selain itu `false`.
    */
   isEmpty() {
      return this.size() === 0;
   }

   /**
    * Mengembalikan jumlah total elemen yang sedang menunggu di dalam antrean.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {number} Ukuran antrean saat ini.
    */
   size() {
      return this.tailIndex - this.headIndex;
   }

   /**
    * Menghapus seluruh elemen dari antrean dan mereset indeks head/tail.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {void}
    */
   clear() {
      this.storage.clear();
      this.headIndex = 0;
      this.tailIndex = 0;
   }

   /**
    * Mengembalikan salinan array berisi elemen-elemen antrean berurutan dari depan ke belakang.
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(n)
    *
    * @returns {Array<any>} Array baru yang berisi elemen-elemen antrean.
    */
   toArray() {
      const result = [];

      for (let currentIndex = this.headIndex; currentIndex < this.tailIndex; currentIndex += 1) {
         result.push(this.storage.get(currentIndex));
      }

      return result;
   }
}
