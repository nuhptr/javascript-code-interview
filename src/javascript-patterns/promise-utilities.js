/**
 * Membuat Promise yang selesai (resolve) setelah `delayMilliseconds`.
 *
 * Use-case: Memberikan jeda asinkron yang terkontrol di antara percobaan retry
 * atau pada alur kerja asinkron berbasis waktu.
 *
 * @param {number} delayMilliseconds - Durasi tunggu dalam milidetik.
 * @returns {Promise<void>} Promise yang selesai setelah jeda berakhir.
 */
export function delay(delayMilliseconds) {
   return new Promise((resolve) => {
      setTimeout(resolve, delayMilliseconds);
   });
}

/**
 * Implementasi kustom `Promise.all` yang mengembalikan array hasil sesuai urutan asli
 * `promiseList`, atau langsung gagal (reject) saat terjadi kegagalan pertama.
 *
 * Use-case: Menjalankan beberapa operasi asinkron independen secara bersamaan ketika
 * seluruh hasil dibutuhkan sebelum melanjutkan proses berikutnya.
 *
 * Edge cases:
 * - Menerima segala bentuk iterable (Array, Set, generator, dll.).
 * - Iterable kosong langsung selesai dengan array kosong `[]`.
 * - Nilai non-promise di dalam `promiseList` dibungkus menggunakan `Promise.resolve`.
 *
 * @param {Iterable<any>} promiseList - Iterable berisi promise atau nilai biasa.
 * @returns {Promise<any[]>} Promise yang menghasilkan array hasil secara berurutan.
 */
export function promiseAll(promiseList) {
   return new Promise((resolve, reject) => {
      if (
         promiseList === null ||
         promiseList === undefined ||
         typeof promiseList[Symbol.iterator] !== "function"
      ) {
         reject(new TypeError("Expected promiseList to be an iterable."));
         return;
      }

      const itemsArray = Array.from(promiseList);
      const totalCount = itemsArray.length;

      if (totalCount === 0) {
         resolve([]);
         return;
      }

      const resolvedResults = new Array(totalCount);
      let completedCount = 0;

      itemsArray.forEach((promiseItem, itemIndex) => {
         Promise.resolve(promiseItem).then(
            (resolvedValue) => {
               resolvedResults[itemIndex] = resolvedValue;
               completedCount += 1;

               if (completedCount === totalCount) {
                  resolve(resolvedResults);
               }
            },
            (rejectionReason) => {
               reject(rejectionReason);
            },
         );
      });
   });
}

/**
 * Implementasi kustom `Promise.race` yang selesai mengikuti hasil (fulfillment atau rejection)
 * dari promise pertama di dalam `promiseList` yang lebih dulu selesai.
 *
 * Use-case: Mengimplementasikan timeout pada permintaan jaringan atau memilih respons
 * tercepat dari beberapa sumber data asinkron yang redundan.
 *
 * Edge cases:
 * - Menerima segala bentuk iterable (Array, Set, dll.).
 * - Nilai non-promise langsung selesai sebagai nilai terpenuhi (fulfilled).
 * - Iterable kosong mengembalikan Promise yang tetap pending secara permanen (sesuai perilaku native `Promise.race`).
 *
 * @param {Iterable<any>} promiseList - Iterable berisi promise atau nilai biasa.
 * @returns {Promise<any>} Promise yang mengikuti hasil item pertama yang selesai.
 */
export function promiseRace(promiseList) {
   return new Promise((resolve, reject) => {
      if (
         promiseList === null ||
         promiseList === undefined ||
         typeof promiseList[Symbol.iterator] !== "function"
      ) {
         reject(new TypeError("Expected promiseList to be an iterable."));
         return;
      }

      for (const promiseItem of promiseList) {
         Promise.resolve(promiseItem).then(resolve, reject);
      }
   });
}

/**
 * Mengulang operasi asinkron yang gagal hingga `maxAttempts` kali menggunakan
 * jeda exponential backoff (`initialDelayMilliseconds * 2 ** (attemptNumber - 1)`).
 *
 * Use-case: Meningkatkan ketahanan aplikasi terhadap gangguan jaringan sementara,
 * rate limit, atau API upstream yang tidak stabil tanpa membebani server tujuan.
 *
 * Edge cases:
 * - Meneruskan `attemptNumber` berbasis 1 ke `asyncOperation` pada setiap percobaan.
 * - Melempar error terakhir yang terjadi jika seluruh `maxAttempts` telah habis.
 * - Memvalidasi `asyncOperation`, `maxAttempts`, dan `initialDelayMilliseconds`.
 *
 * @template ResultType
 * @param {(attemptNumber: number) => Promise<ResultType>} asyncOperation - Tugas asinkron yang akan dijalankan dan diulang jika gagal.
 * @param {number} [maxAttempts=3] - Jumlah maksimum total percobaan (bilangan bulat >= 1).
 * @param {number} [initialDelayMilliseconds=10] - Jeda dasar backoff dalam milidetik sebelum percobaan kedua.
 * @returns {Promise<ResultType>} Selesai dengan hasil operasi jika salah satu percobaan berhasil.
 * @throws {TypeError | RangeError | any} Melempar error validasi atau error kegagalan terakhir setelah semua percobaan gagal.
 */
export async function retryWithBackoff(
   asyncOperation,
   maxAttempts = 3,
   initialDelayMilliseconds = 10,
) {
   if (typeof asyncOperation !== "function") {
      throw new TypeError("Expected asyncOperation to be a function.");
   }

   if (!Number.isInteger(maxAttempts) || maxAttempts < 1) {
      throw new RangeError("Expected maxAttempts to be an integer greater than or equal to 1.");
   }

   if (
      typeof initialDelayMilliseconds !== "number" ||
      Number.isNaN(initialDelayMilliseconds) ||
      initialDelayMilliseconds < 0
   ) {
      throw new TypeError("Expected initialDelayMilliseconds to be a non-negative number.");
   }

   let lastError;

   for (let attemptNumber = 1; attemptNumber <= maxAttempts; attemptNumber += 1) {
      try {
         return await asyncOperation(attemptNumber);
      } catch (operationError) {
         lastError = operationError;

         if (attemptNumber < maxAttempts) {
            const backoffDelayMilliseconds = initialDelayMilliseconds * 2 ** (attemptNumber - 1);
            await delay(backoffDelayMilliseconds);
         }
      }
   }

   throw lastError;
}
