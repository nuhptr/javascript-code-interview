/**
 * Membuat fungsi pembungkus (wrapper) debounced untuk `callbackFunction` yang menunda
 * eksekusinya hingga `delayMilliseconds` berlalu sejak pemanggilan terakhir.
 *
 * Use-case: Mencegah eksekusi berulang saat terjadi event input pengguna yang cepat,
 * seperti pencarian search-as-you-type, handler resize jendela, atau auto-save formulir.
 *
 * Fungsi yang dikembalikan mempertahankan konteks `this` dan argumen dari pemanggilan
 * terakhir, serta menyediakan method `.cancel()` untuk membatalkan eksekusi yang tertunda.
 *
 * @param {(...argumentsList: any[]) => any} callbackFunction - Fungsi yang akan di-debounce.
 * @param {number} [delayMilliseconds=0] - Durasi tunggu dalam milidetik sebelum fungsi dijalankan.
 * @returns {((...argumentsList: any[]) => void) & { cancel: () => void }} Fungsi wrapper debounced dengan method `.cancel()`.
 * @throws {TypeError} Jika `callbackFunction` bukan fungsi atau `delayMilliseconds` tidak valid.
 */
export function debounce(callbackFunction, delayMilliseconds = 0) {
   if (typeof callbackFunction !== "function") {
      throw new TypeError("Expected callbackFunction to be a function.");
   }

   if (
      typeof delayMilliseconds !== "number" ||
      Number.isNaN(delayMilliseconds) ||
      delayMilliseconds < 0
   ) {
      throw new TypeError("Expected delayMilliseconds to be a non-negative number.");
   }

   let pendingTimerId = null;

   /**
    * Menjadwalkan `callbackFunction` agar berjalan setelah `delayMilliseconds`,
    * dan mereset timer sebelumnya jika masih tertunda.
    *
    * @param {...any} argumentsList - Daftar argumen yang diteruskan ke `callbackFunction`.
    * @returns {void}
    */
   function debouncedWrapper(...argumentsList) {
      const executionContext = this;

      if (pendingTimerId !== null) {
         clearTimeout(pendingTimerId);
      }

      pendingTimerId = setTimeout(() => {
         pendingTimerId = null;
         callbackFunction.apply(executionContext, argumentsList);
      }, delayMilliseconds);
   }

   /**
    * Membatalkan eksekusi debounced yang sedang tertunda sehingga `callbackFunction` tidak dijalankan.
    *
    * @returns {void}
    */
   debouncedWrapper.cancel = function cancelPendingInvocation() {
      if (pendingTimerId !== null) {
         clearTimeout(pendingTimerId);
         pendingTimerId = null;
      }
   };

   return debouncedWrapper;
}

/**
 * Membuat fungsi pembungkus (wrapper) throttled untuk `callbackFunction` yang memastikan
 * fungsi dijalankan maksimal sekali dalam rentang `intervalMilliseconds` (eksekusi leading-edge).
 *
 * Use-case: Membatasi laju eksekusi event berfrekuensi tinggi seperti scroll listener,
 * pelacakan mousemove, atau pencegahan klik tombol berulang tanpa menghilangkan respons awal.
 *
 * Edge cases:
 * - Pemanggilan pertama selalu langsung dieksekusi.
 * - Pemanggilan sebelum `intervalMilliseconds` berlalu diabaikan dan mengembalikan `undefined`.
 * - Mempertahankan konteks `this` dan mengembalikan hasil `callbackFunction` saat dieksekusi.
 *
 * @param {(...argumentsList: any[]) => any} callbackFunction - Fungsi yang akan di-throttle.
 * @param {number} [intervalMilliseconds=0] - Jeda minimum dalam milidetik antar eksekusi.
 * @returns {(...argumentsList: any[]) => any} Fungsi wrapper throttled.
 * @throws {TypeError} Jika `callbackFunction` bukan fungsi atau `intervalMilliseconds` tidak valid.
 */
export function throttle(callbackFunction, intervalMilliseconds = 0) {
   if (typeof callbackFunction !== "function") {
      throw new TypeError("Expected callbackFunction to be a function.");
   }

   if (
      typeof intervalMilliseconds !== "number" ||
      Number.isNaN(intervalMilliseconds) ||
      intervalMilliseconds < 0
   ) {
      throw new TypeError("Expected intervalMilliseconds to be a non-negative number.");
   }

   let lastInvocationTimestamp = null;

   /**
    * Menjalankan `callbackFunction` hanya jika minimal `intervalMilliseconds` telah berlalu
    * sejak eksekusi sebelumnya.
    *
    * @param {...any} argumentsList - Daftar argumen yang diteruskan ke `callbackFunction`.
    * @returns {any} Nilai kembalian `callbackFunction` saat dieksekusi, atau `undefined` jika ditahan.
    */
   return function throttledWrapper(...argumentsList) {
      const currentTimestamp = Date.now();

      if (
         lastInvocationTimestamp === null ||
         currentTimestamp - lastInvocationTimestamp >= intervalMilliseconds
      ) {
         lastInvocationTimestamp = currentTimestamp;
         return callbackFunction.apply(this, argumentsList);
      }

      return undefined;
   };
}
