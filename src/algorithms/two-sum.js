/**
 * Mencari indeks berbasis nol dari dua elemen berbeda pada array tidak terurut yang
 * jumlah nilainya sama dengan `targetSum`, menggunakan hash map untuk pencarian komplemen satu lintasan.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(n) untuk menyimpan peta nilai yang sudah dikunjungi.
 *
 * @param {number[]} numbers - Array angka tidak terurut yang akan dicari.
 * @param {number} targetSum - Jumlah target dari dua angka yang dipilih.
 * @returns {[number, number] | null} Pasangan `[firstIndex, secondIndex]` jika ditemukan, atau `null` jika tidak ada.
 */
export function findTwoSumIndices(numbers, targetSum) {
   const seenIndicesByValue = new Map();

   for (let currentIndex = 0; currentIndex < numbers.length; currentIndex += 1) {
      const currentNumber = numbers[currentIndex];
      const complement = targetSum - currentNumber;

      if (seenIndicesByValue.has(complement)) {
         return [seenIndicesByValue.get(complement), currentIndex];
      }

      seenIndicesByValue.set(currentNumber, currentIndex);
   }

   return null;
}

/**
 * Mencari indeks berbasis nol dari dua elemen berbeda pada array terurut menaik
 * yang jumlah nilainya sama dengan `targetSum`, menggunakan dua pointer yang saling mendekat tanpa memori tambahan.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(1)
 *
 * @param {number[]} sortedNumbers - Array angka yang sudah terurut menaik.
 * @param {number} targetSum - Jumlah target dari dua angka yang dipilih.
 * @returns {[number, number] | null} Pasangan `[leftIndex, rightIndex]` jika ditemukan, atau `null` jika tidak ada.
 */
export function findTwoSumSorted(sortedNumbers, targetSum) {
   let leftIndex = 0;
   let rightIndex = sortedNumbers.length - 1;

   while (leftIndex < rightIndex) {
      const pairSum = sortedNumbers[leftIndex] + sortedNumbers[rightIndex];

      if (pairSum === targetSum) {
         return [leftIndex, rightIndex];
      }

      if (pairSum < targetSum) {
         leftIndex += 1;
      } else {
         rightIndex -= 1;
      }
   }

   return null;
}
