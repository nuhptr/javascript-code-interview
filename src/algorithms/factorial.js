/**
 * Memvalidasi bahwa input faktorial yang diberikan adalah bilangan bulat (integer).
 * Digunakan sebagai penjaga bersama di seluruh implementasi faktorial agar gagal cepat pada input tidak valid.
 *
 * Kompleksitas Waktu: O(1)
 * Kompleksitas Ruang: O(1)
 *
 * @param {number} targetNumber - Nilai kandidat yang akan divalidasi.
 * @returns {void}
 * @throws {RangeError} Jika `targetNumber` bukan bilangan bulat.
 */
function assertIntegerInput(targetNumber) {
   if (!Number.isInteger(targetNumber)) {
      throw new RangeError("targetNumber must be an integer");
   }
}

/**
 * Menghitung faktorial sebuah bilangan menggunakan perulangan iteratif.
 * Cocok untuk kebutuhan produksi karena menghindari beban call stack rekursi.
 * Mengembalikan `1` jika `targetNumber <= 0`.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(1)
 *
 * @param {number} targetNumber - Bilangan bulat non-negatif yang akan dihitung faktorialnya.
 * @returns {number} Nilai hasil perhitungan faktorial.
 */
export function factorialIterative(targetNumber) {
   assertIntegerInput(targetNumber);

   if (targetNumber <= 0) {
      return 1;
   }

   let product = 1;
   for (let currentFactor = targetNumber; currentFactor >= 1; currentFactor -= 1) {
      product *= currentFactor;
   }

   return product;
}

/**
 * Menghitung faktorial sebuah bilangan menggunakan rekursi langsung.
 * Mendemonstrasikan relasi rekurensi klasik (`n! = n * (n - 1)!`).
 * Mengembalikan `1` jika `targetNumber <= 0`.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(n) karena penggunaan call stack rekursi.
 *
 * @param {number} targetNumber - Bilangan bulat non-negatif yang akan dihitung faktorialnya.
 * @returns {number} Nilai hasil perhitungan faktorial.
 */
export function factorialRecursive(targetNumber) {
   assertIntegerInput(targetNumber);

   if (targetNumber <= 0) {
      return 1;
   }

   return targetNumber * factorialRecursive(targetNumber - 1);
}

/**
 * Menghitung faktorial sebuah bilangan menggunakan tail recursion dengan akumulator eksplisit.
 * Berguna untuk mengilustrasikan bentuk tail-call di mana pemanggilan rekursif menjadi operasi terakhir.
 * Mengembalikan `1` (atau nilai `accumulator` saat ini) jika `targetNumber <= 0`.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(n) pada engine tanpa tail-call optimization, O(1) jika mendukung TCO.
 *
 * @param {number} targetNumber - Bilangan bulat non-negatif yang akan dihitung faktorialnya.
 * @param {number} [accumulator=1] - Hasil perkalian sementara yang diteruskan antar pemanggilan rekursif.
 * @returns {number} Nilai hasil perhitungan faktorial.
 */
export function factorialTailRecursive(targetNumber, accumulator = 1) {
   assertIntegerInput(targetNumber);

   if (targetNumber <= 0) {
      return accumulator;
   }

   return factorialTailRecursive(targetNumber - 1, accumulator * targetNumber);
}
