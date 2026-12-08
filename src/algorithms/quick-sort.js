import Comparator from "../utils/comparator.js";

/**
 * Mengurutkan array menggunakan Quick Sort dengan partisi tiga arah tanpa memutasi array input.
 * Memilih elemen tengah sebagai pivot membantu menghindari penurunan performa O(n^2) pada data terurut,
 * sementara pemisahan ke kelompok lebih kecil, sama, dan lebih besar menangani duplikat secara efisien.
 * Menerima injeksi `Comparator` (prinsip Dependency Inversion) untuk pengurutan yang fleksibel.
 *
 * Kompleksitas Waktu: O(n log n) rata-rata, O(n^2) pada kasus terburuk.
 * Kompleksitas Ruang: O(n) untuk array partisi non-mutatif dan call stack rekursi.
 *
 * @template T
 * @param {T[]} items - Array input berisi elemen yang akan diurutkan.
 * @param {Comparator} [comparator=new Comparator()] - Pembanding yang menentukan urutan data.
 * @returns {T[]} Array baru berisi seluruh elemen yang sudah terurut sesuai `comparator`.
 */
export function quickSort(items, comparator = new Comparator()) {
   if (items.length <= 1) {
      return items.slice();
   }

   const pivotIndex = Math.floor(items.length / 2);
   const pivotItem = items[pivotIndex];

   const smallerItems = [];
   const equalItems = [];
   const greaterItems = [];

   for (const currentItem of items) {
      if (comparator.lessThan(currentItem, pivotItem)) {
         smallerItems.push(currentItem);
      } else if (comparator.greaterThan(currentItem, pivotItem)) {
         greaterItems.push(currentItem);
      } else {
         equalItems.push(currentItem);
      }
   }

   return [
      ...quickSort(smallerItems, comparator),
      ...equalItems,
      ...quickSort(greaterItems, comparator),
   ];
}
