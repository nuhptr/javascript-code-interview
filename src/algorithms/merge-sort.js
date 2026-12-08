import Comparator from "../utils/comparator.js";

/**
 * Menggabungkan dua array yang sudah terurut menjadi satu array terurut sambil
 * mempertahankan urutan relatif elemen yang bernilai sama (penggabungan stabil).
 *
 * Kompleksitas Waktu: O(n + m) di mana `n` dan `m` adalah panjang masing-masing belahan array.
 * Kompleksitas Ruang: O(n + m) untuk array hasil penggabungan.
 *
 * @template T
 * @param {T[]} leftItems - Belahan array pertama yang sudah terurut.
 * @param {T[]} rightItems - Belahan array kedua yang sudah terurut.
 * @param {Comparator} comparator - Pembanding yang menentukan urutan data.
 * @returns {T[]} Array baru hasil penggabungan yang sudah terurut.
 */
function mergeSortedArrays(leftItems, rightItems, comparator) {
   const mergedItems = [];
   let leftIndex = 0;
   let rightIndex = 0;

   while (leftIndex < leftItems.length && rightIndex < rightItems.length) {
      if (comparator.lessThanOrEqual(leftItems[leftIndex], rightItems[rightIndex])) {
         mergedItems.push(leftItems[leftIndex]);
         leftIndex += 1;
      } else {
         mergedItems.push(rightItems[rightIndex]);
         rightIndex += 1;
      }
   }

   while (leftIndex < leftItems.length) {
      mergedItems.push(leftItems[leftIndex]);
      leftIndex += 1;
   }

   while (rightIndex < rightItems.length) {
      mergedItems.push(rightItems[rightIndex]);
      rightIndex += 1;
   }

   return mergedItems;
}

/**
 * Mengurutkan array menggunakan Merge Sort berbasis divide-and-conquer yang stabil tanpa memutasi array input.
 * Menerima injeksi `Comparator` (prinsip Dependency Inversion) untuk pengurutan kustom atau terbalik.
 *
 * Kompleksitas Waktu: O(n log n) pada kasus terbaik, rata-rata, maupun terburuk.
 * Kompleksitas Ruang: O(n) untuk array sementara saat proses penggabungan.
 *
 * @template T
 * @param {T[]} items - Array input berisi elemen yang akan diurutkan.
 * @param {Comparator} [comparator=new Comparator()] - Pembanding yang menentukan urutan data.
 * @returns {T[]} Array baru berisi seluruh elemen yang sudah terurut sesuai `comparator`.
 */
export function mergeSort(items, comparator = new Comparator()) {
   if (items.length <= 1) {
      return items.slice();
   }

   const middleIndex = Math.floor(items.length / 2);
   const leftHalf = mergeSort(items.slice(0, middleIndex), comparator);
   const rightHalf = mergeSort(items.slice(middleIndex), comparator);

   return mergeSortedArrays(leftHalf, rightHalf, comparator);
}
