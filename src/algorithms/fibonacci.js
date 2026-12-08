/**
 * Memvalidasi bahwa posisi atau jumlah suku Fibonacci yang diberikan adalah bilangan bulat non-negatif.
 * Mencegah rekursi tak terbatas atau indeks negatif yang tidak valid di seluruh fungsi Fibonacci.
 *
 * Kompleksitas Waktu: O(1)
 * Kompleksitas Ruang: O(1)
 *
 * @param {number} value - Nilai kandidat posisi atau jumlah suku yang akan divalidasi.
 * @param {string} parameterName - Nama parameter deskriptif untuk pesan error.
 * @returns {void}
 * @throws {RangeError} Jika `value` bukan bilangan bulat non-negatif.
 */
function assertNonNegativeInteger(value, parameterName) {
   if (!Number.isInteger(value) || value < 0) {
      throw new RangeError(`${parameterName} must be a non-negative integer`);
   }
}

/**
 * Menghitung bilangan Fibonacci pada indeks berbasis nol `position` secara iteratif.
 * Menggunakan ruang konstan dengan hanya menyimpan dua nilai Fibonacci terakhir.
 * Deret dimulai dari: `0, 1, 1, 2, 3, 5, 8, ...`
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(1)
 *
 * @param {number} position - Indeks berbasis nol dalam deret Fibonacci.
 * @returns {number} Bilangan Fibonacci pada posisi `position`.
 */
export function fibonacciIterative(position) {
   assertNonNegativeInteger(position, "position");

   if (position <= 1) {
      return position;
   }

   let previousValue = 0;
   let currentValue = 1;

   for (let step = 2; step <= position; step += 1) {
      const nextValue = previousValue + currentValue;
      previousValue = currentValue;
      currentValue = nextValue;
   }

   return currentValue;
}

/**
 * Menghitung bilangan Fibonacci pada indeks berbasis nol `position` menggunakan memoization top-down.
 * Menghilangkan perhitungan ulang eksponensial pada submasalah yang tumpang tindih melalui cache `Map`.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(n) untuk cache dan call stack rekursi.
 *
 * @param {number} position - Indeks berbasis nol dalam deret Fibonacci.
 * @param {Map<number, number>} [cache=new Map()] - Tabel memoization yang menyimpan nilai yang sudah dihitung.
 * @returns {number} Bilangan Fibonacci pada posisi `position`.
 */
export function fibonacciMemoized(position, cache = new Map()) {
   assertNonNegativeInteger(position, "position");

   if (position <= 1) {
      return position;
   }

   if (cache.has(position)) {
      return cache.get(position);
   }

   const computedValue =
      fibonacciMemoized(position - 1, cache) + fibonacciMemoized(position - 2, cache);
   cache.set(position, computedValue);

   return computedValue;
}

/**
 * Menghasilkan array yang berisi `count` suku pertama dari deret Fibonacci.
 * Berguna untuk visualisasi deret, pengujian, atau pembuatan tabel pencarian kecil.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(n) untuk array deret yang dikembalikan.
 *
 * @param {number} count - Jumlah total suku Fibonacci yang ingin dihasilkan.
 * @returns {number[]} Array berisi `count` bilangan Fibonacci pertama.
 */
export function generateFibonacciSequence(count) {
   assertNonNegativeInteger(count, "count");

   if (count === 0) {
      return [];
   }

   if (count === 1) {
      return [0];
   }

   const sequence = [0, 1];
   for (let index = 2; index < count; index += 1) {
      sequence.push(sequence[index - 1] + sequence[index - 2]);
   }

   return sequence;
}
