/**
 * Membungkus `targetFunction` dengan cache memoization berdasarkan kunci dari `keyResolver`.
 *
 * Use-case: Menghindari komputasi mahal yang berulang (seperti dynamic programming rekursif,
 * derived selector, atau fungsi pemformatan murni) saat dipanggil berkali-kali dengan argumen sama.
 *
 * Edge cases:
 * - Menggunakan `Map.prototype.has` sehingga nilai kembalian `undefined`, `null`, `0`, dan `false` tetap ter-cache secara akurat.
 * - Nilai bawaan `keyResolver` adalah `(...argumentsList) => JSON.stringify(argumentsList)`.
 * - Mempertahankan konteks `this` saat memanggil `targetFunction`.
 * - Menyediakan properti `.cache` (`Map` internal) dan method `.clearCache()` pada wrapper yang dikembalikan.
 *
 * @template {(...argumentsList: any[]) => any} FunctionType
 * @param {FunctionType} targetFunction - Fungsi murni yang hasilnya akan disimpan di cache.
 * @param {(...argumentsList: Parameters<FunctionType>) => any} [keyResolver] - Fungsi opsional untuk menghasilkan kunci cache kustom.
 * @returns {FunctionType & { cache: Map<any, ReturnType<FunctionType>>, clearCache: () => void }} Fungsi wrapper yang telah dimemoisasi.
 * @throws {TypeError} Jika `targetFunction` bukan fungsi atau `keyResolver` yang diberikan bukan fungsi.
 */
export function memoize(
   targetFunction,
   keyResolver = (...argumentsList) => JSON.stringify(argumentsList),
) {
   if (typeof targetFunction !== "function") {
      throw new TypeError("Expected targetFunction to be a function.");
   }

   if (typeof keyResolver !== "function") {
      throw new TypeError("Expected keyResolver to be a function.");
   }

   const resultCache = new Map();

   /**
    * Mengembalikan hasil dari cache untuk kunci yang dihasilkan, atau menghitung lalu menyimpannya ke cache.
    *
    * @param {...any} argumentsList - Daftar argumen yang diteruskan ke `targetFunction`.
    * @returns {any} Nilai kembalian dari cache atau hasil perhitungan baru.
    */
   function memoizedWrapper(...argumentsList) {
      const cacheKey = keyResolver(...argumentsList);

      if (resultCache.has(cacheKey)) {
         return resultCache.get(cacheKey);
      }

      const computedResult = targetFunction.apply(this, argumentsList);
      resultCache.set(cacheKey, computedResult);
      return computedResult;
   }

   memoizedWrapper.cache = resultCache;

   /**
    * Menghapus seluruh entri yang tersimpan di dalam cache memoization.
    *
    * @returns {void}
    */
   memoizedWrapper.clearCache = function clearMemoizationCache() {
      resultCache.clear();
   };

   return memoizedWrapper;
}

/**
 * Mengubah fungsi multi-argumen menjadi fungsi curried yang mendukung
 * penerapan bertahap dan parsial (partial application) hingga seluruh parameter terpenuhi.
 *
 * Use-case: Menyusun fungsi khusus yang dapat digunakan ulang dari fungsi utilitas umum
 * (misalnya mengikat konfigurasi awal, prefix logger, atau predikat filter)
 * dalam pipeline pemrograman fungsional.
 *
 * Edge cases:
 * - Bergantung pada `targetFunction.length` (jumlah parameter yang dideklarasikan sebelum default/rest parameter).
 * - Mendukung pemanggilan satu argumen (`curried(1)(2)(3)`), gabungan (`curried(1, 2)(3)`),
 *   maupun pemanggilan penuh sekaligus (`curried(1, 2, 3)`).
 * - Fungsi parsial bersifat murni dan dapat digunakan ulang tanpa memodifikasi daftar argumen sebelumnya.
 *
 * @param {(...argumentsList: any[]) => any} targetFunction - Fungsi yang akan di-curry.
 * @returns {(...argumentsList: any[]) => any} Versi curried dari `targetFunction`.
 * @throws {TypeError} Jika `targetFunction` bukan fungsi.
 */
export function curry(targetFunction) {
   if (typeof targetFunction !== "function") {
      throw new TypeError("Expected targetFunction to be a function.");
   }

   const requiredArity = targetFunction.length;

   /**
    * Mengumpulkan argumen lintas pemanggilan hingga `requiredArity` terpenuhi, lalu
    * memanggil `targetFunction` dengan seluruh argumen yang terkumpul.
    *
    * @param {...any} collectedArguments - Argumen yang telah terkumpul sejauh ini.
    * @returns {any} Hasil akhir jika argumen sudah cukup, atau fungsi baru untuk menerima sisa argumen.
    */
   return function curriedWrapper(...collectedArguments) {
      if (collectedArguments.length >= requiredArity) {
         return targetFunction.apply(this, collectedArguments);
      }

      return function nextCurriedStep(...nextArguments) {
         return curriedWrapper.apply(this, [...collectedArguments, ...nextArguments]);
      };
   };
}
