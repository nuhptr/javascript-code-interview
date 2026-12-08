/**
 * Struktur data tumpukan Last-In, First-Out (LIFO) yang digunakan untuk parsing ekspresi,
 * riwayat undo/redo, algoritma backtracking, dan simulasi call stack.
 */
export class Stack {
   /**
    * Menginisialisasi Stack kosong yang didukung oleh array internal.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    */
   constructor() {
      this.items = [];
   }

   /**
    * Menambahkan elemen ke bagian paling atas tumpukan.
    * Digunakan setiap kali state atau simbol baru perlu ditunda untuk diproses secara LIFO.
    *
    * Kompleksitas waktu: O(1) amortized
    * Kompleksitas ruang: O(1)
    *
    * @param {any} item - Elemen yang akan ditambahkan ke tumpukan.
    * @returns {number} Jumlah elemen terbaru di dalam tumpukan.
    */
   push(item) {
      this.items.push(item);
      return this.items.length;
   }

   /**
    * Menghapus dan mengembalikan elemen paling atas dari tumpukan.
    * Mengembalikan `undefined` saat tumpukan kosong.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {any} Elemen paling atas yang dihapus, atau `undefined` jika kosong.
    */
   pop() {
      if (this.isEmpty()) {
         return undefined;
      }

      return this.items.pop();
   }

   /**
    * Melihat elemen paling atas tumpukan tanpa menghapusnya.
    * Mengembalikan `undefined` saat tumpukan kosong.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {any} Elemen paling atas, atau `undefined` jika kosong.
    */
   peek() {
      if (this.isEmpty()) {
         return undefined;
      }

      return this.items[this.items.length - 1];
   }

   /**
    * Memeriksa apakah tumpukan saat ini tidak memiliki elemen sama sekali.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {boolean} `true` jika tumpukan kosong, selain itu `false`.
    */
   isEmpty() {
      return this.items.length === 0;
   }

   /**
    * Mengembalikan jumlah total elemen yang tersimpan di dalam tumpukan saat ini.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {number} Ukuran tumpukan saat ini.
    */
   size() {
      return this.items.length;
   }

   /**
    * Menghapus seluruh elemen dari tumpukan dan mengembalikannya ke kondisi kosong.
    *
    * Kompleksitas waktu: O(1)
    * Kompleksitas ruang: O(1)
    *
    * @returns {void}
    */
   clear() {
      this.items = [];
   }

   /**
    * Mengembalikan salinan dangkal (shallow copy) elemen tumpukan dari bawah ke atas.
    * Mencegah pemanggil mengubah penyimpanan internal tumpukan secara langsung.
    *
    * Kompleksitas waktu: O(n)
    * Kompleksitas ruang: O(n)
    *
    * @returns {Array<any>} Array baru yang berisi elemen-elemen tumpukan.
    */
   toArray() {
      return [...this.items];
   }
}

/**
 * Memvalidasi apakah semua tanda kurung `()`, kurung siku `[]`, dan kurung kurawal `{}`
 * pada suatu ekspresi dibuka dan ditutup dengan benar sesuai urutan LIFO.
 * Mendemonstrasikan contoh kasus wawancara klasik untuk struktur data Stack.
 * Karakter selain tanda kurung akan diabaikan.
 *
 * Kompleksitas waktu: O(n), dengan n adalah panjang `expression`.
 * Kompleksitas ruang: O(n) pada kasus terburuk saat semua karakter adalah tanda kurung buka.
 *
 * @param {string} expression - String masukan yang akan divalidasi.
 * @returns {boolean} `true` jika semua pasangan tanda kurung seimbang, selain itu `false`.
 * @throws {TypeError} Dilempar jika `expression` bukan bertipe string.
 */
export function isBalancedBrackets(expression) {
   if (typeof expression !== "string") {
      throw new TypeError("Expression must be a string");
   }

   const closingToOpeningMap = new Map([
      [")", "("],
      ["]", "["],
      ["}", "{"],
   ]);
   const openingBrackets = new Set(["(", "[", "{"]);
   const bracketStack = new Stack();

   for (const character of expression) {
      if (openingBrackets.has(character)) {
         bracketStack.push(character);
      } else if (closingToOpeningMap.has(character)) {
         const expectedOpening = closingToOpeningMap.get(character);
         if (bracketStack.isEmpty() || bracketStack.pop() !== expectedOpening) {
            return false;
         }
      }
   }

   return bracketStack.isEmpty();
}
