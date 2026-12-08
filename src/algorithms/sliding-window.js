/**
 * Mencari jumlah terbesar yang mungkin dari subarray berurutan (contiguous) menggunakan algoritma Kadane.
 * Menangani array yang seluruh elemennya negatif dengan akurat dan mengembalikan `0` untuk array kosong.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(1)
 *
 * @param {number[]} numbers - Deret bilangan positif, nol, atau negatif.
 * @returns {number} Jumlah subarray berurutan maksimum, atau `0` jika `numbers` kosong.
 */
export function findMaximumSubarraySum(numbers) {
   if (numbers.length === 0) {
      return 0;
   }

   let currentSubarraySum = numbers[0];
   let maximumSubarraySum = numbers[0];

   for (let index = 1; index < numbers.length; index += 1) {
      const currentNumber = numbers[index];
      currentSubarraySum = Math.max(currentNumber, currentSubarraySum + currentNumber);
      maximumSubarraySum = Math.max(maximumSubarraySum, currentSubarraySum);
   }

   return maximumSubarraySum;
}

/**
 * Menghitung panjang substring terpanjang tanpa karakter berulang menggunakan sliding window dinamis
 * yang didukung `Map` untuk mencatat indeks kemunculan terakhir setiap karakter.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(min(n, ukuranAlfabet))
 *
 * @param {string} inputText - Teks input yang akan diperiksa substring berkarakter uniknya.
 * @returns {number} Panjang substring terpanjang dengan seluruh karakter berbeda.
 */
export function findLongestUniqueSubstringLength(inputText) {
   const lastSeenIndexByCharacter = new Map();
   let windowStartIndex = 0;
   let longestLength = 0;

   for (let windowEndIndex = 0; windowEndIndex < inputText.length; windowEndIndex += 1) {
      const character = inputText[windowEndIndex];
      const previousIndex = lastSeenIndexByCharacter.get(character);

      if (previousIndex !== undefined && previousIndex >= windowStartIndex) {
         windowStartIndex = previousIndex + 1;
      }

      lastSeenIndexByCharacter.set(character, windowEndIndex);
      const currentWindowLength = windowEndIndex - windowStartIndex + 1;
      if (currentWindowLength > longestLength) {
         longestLength = currentWindowLength;
      }
   }

   return longestLength;
}
