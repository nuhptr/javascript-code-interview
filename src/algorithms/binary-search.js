import Comparator from "../utils/comparator.js";

/**
 * Mencari `targetValue` dalam array terurut menggunakan binary search iteratif.
 * Menerima injeksi `Comparator` (prinsip Dependency Inversion) agar mendukung nilai primitif
 * maupun pengurutan objek kustom tanpa mengubah logika pencarian.
 *
 * Kompleksitas Waktu: O(log n)
 * Kompleksitas Ruang: O(1)
 *
 * @template T
 * @param {T[]} sortedItems - Array yang sudah terurut sesuai `comparator`.
 * @param {T} targetValue - Nilai yang ingin dicari di dalam `sortedItems`.
 * @param {Comparator} [comparator=new Comparator()] - Pembanding yang menentukan urutan data.
 * @returns {number} Indeks berbasis nol dari `targetValue` jika ditemukan, atau `-1` jika tidak ada.
 */
export function binarySearchIterative(sortedItems, targetValue, comparator = new Comparator()) {
   let leftIndex = 0;
   let rightIndex = sortedItems.length - 1;

   while (leftIndex <= rightIndex) {
      const middleIndex = leftIndex + Math.floor((rightIndex - leftIndex) / 2);
      const middleItem = sortedItems[middleIndex];

      if (comparator.equal(middleItem, targetValue)) {
         return middleIndex;
      }

      if (comparator.lessThan(middleItem, targetValue)) {
         leftIndex = middleIndex + 1;
      } else {
         rightIndex = middleIndex - 1;
      }
   }

   return -1;
}

/**
 * Mencari `targetValue` dalam array terurut menggunakan binary search rekursif.
 * Menerima injeksi `Comparator` (prinsip Dependency Inversion) dan batas pencarian eksplisit
 * untuk membagi ruang pencarian menjadi dua pada setiap langkah rekursif.
 *
 * Kompleksitas Waktu: O(log n)
 * Kompleksitas Ruang: O(log n) karena penggunaan call stack rekursi.
 *
 * @template T
 * @param {T[]} sortedItems - Array yang sudah terurut sesuai `comparator`.
 * @param {T} targetValue - Nilai yang ingin dicari di dalam `sortedItems`.
 * @param {Comparator} [comparator=new Comparator()] - Pembanding yang menentukan urutan data.
 * @param {number} [leftIndex=0] - Batas bawah pencarian (inklusif).
 * @param {number} [rightIndex=sortedItems.length - 1] - Batas atas pencarian (inklusif).
 * @returns {number} Indeks berbasis nol dari `targetValue` jika ditemukan, atau `-1` jika tidak ada.
 */
export function binarySearchRecursive(
   sortedItems,
   targetValue,
   comparator = new Comparator(),
   leftIndex = 0,
   rightIndex = sortedItems.length - 1,
) {
   if (leftIndex > rightIndex) {
      return -1;
   }

   const middleIndex = leftIndex + Math.floor((rightIndex - leftIndex) / 2);
   const middleItem = sortedItems[middleIndex];

   if (comparator.equal(middleItem, targetValue)) {
      return middleIndex;
   }

   if (comparator.lessThan(middleItem, targetValue)) {
      return binarySearchRecursive(
         sortedItems,
         targetValue,
         comparator,
         middleIndex + 1,
         rightIndex,
      );
   }

   return binarySearchRecursive(sortedItems, targetValue, comparator, leftIndex, middleIndex - 1);
}
