/**
 * Cache Least Recently Used (LRU) dengan pencarian, penyisipan, dan penghapusan dalam waktu O(1).
 * Memanfaatkan urutan penyisipan Map pada JavaScript, di mana kunci paling awal adalah entri
 * yang paling jarang digunakan dan kunci paling akhir adalah entri yang paling baru digunakan.
 */
export class LruCache {
   /**
    * Membuat instance LruCache dengan kapasitas tetap berupa bilangan bulat positif.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {number} capacity - Jumlah maksimum pasangan kunci-nilai yang dapat disimpan cache.
    * @throws {RangeError} Dilempar jika `capacity` bukan bilangan bulat positif.
    */
   constructor(capacity) {
      if (!Number.isInteger(capacity) || capacity <= 0) {
         throw new RangeError("Capacity must be a positive integer");
      }

      this.capacity = capacity;
      this.entries = new Map();
   }

   /**
    * Mengambil nilai yang tersimpan untuk `key` dan menandainya sebagai yang paling baru digunakan.
    * Mengembalikan `undefined` jika `key` tidak ditemukan di dalam cache.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {any} key - Kunci yang dicari.
    * @returns {any} Nilai yang tersimpan di cache, atau `undefined` jika cache miss.
    */
   get(key) {
      if (!this.entries.has(key)) {
         return undefined;
      }

      const cachedValue = this.entries.get(key);
      this.entries.delete(key);
      this.entries.set(key, cachedValue);
      return cachedValue;
   }

   /**
    * Menyisipkan atau memperbarui pasangan kunci-nilai dan menandainya sebagai yang paling baru digunakan.
    * Menghapus entri yang paling jarang digunakan saat menyisipkan kunci baru ketika kapasitas penuh.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {any} key - Kunci cache.
    * @param {any} value - Nilai yang akan dikaitkan dengan `key`.
    * @returns {void}
    */
   put(key, value) {
      if (this.entries.has(key)) {
         this.entries.delete(key);
      } else if (this.entries.size >= this.capacity) {
         const leastRecentlyUsedKey = this.entries.keys().next().value;
         this.entries.delete(leastRecentlyUsedKey);
      }

      this.entries.set(key, value);
   }

   /**
    * Memeriksa apakah `key` ada di dalam cache tanpa mengubah urutan keterbaruannya.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @param {any} key - Kunci yang akan diperiksa keberadaannya.
    * @returns {boolean} `true` jika kunci ada di dalam cache, selain itu `false`.
    */
   has(key) {
      return this.entries.has(key);
   }

   /**
    * Mengembalikan jumlah entri yang saat ini tersimpan di dalam cache.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {number} Jumlah entri saat ini.
    */
   size() {
      return this.entries.size;
   }

   /**
    * Menghapus seluruh entri dari dalam cache.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {void}
    */
   clear() {
      this.entries.clear();
   }
}
