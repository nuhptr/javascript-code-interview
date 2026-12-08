/**
 * Pembanding nilai generik untuk memisahkan logika pengurutan dari algoritma
 * dan struktur data (Dependency Inversion Principle).
 */
export default class Comparator {
   /**
    * Membuat instance Comparator dengan fungsi pembanding kustom opsional.
    * Menggunakan `Comparator.defaultCompareFunction` jika tidak diberikan.
    *
    * @param {(firstValue: any, secondValue: any) => number} [compareFunction] Fungsi pembanding kustom.
    */
   constructor(compareFunction) {
      this.compare = compareFunction || Comparator.defaultCompareFunction;
   }

   /**
    * Fungsi pembanding bawaan untuk nilai primitif (angka dan string).
    * Mengembalikan `0` jika sama, `-1` jika `firstValue < secondValue`, dan `1` jika lebih besar.
    *
    * @param {number | string} firstValue Nilai pertama yang dibandingkan.
    * @param {number | string} secondValue Nilai kedua yang dibandingkan.
    * @returns {number} Hasil perbandingan (-1, 0, atau 1).
    */
   static defaultCompareFunction(firstValue, secondValue) {
      if (firstValue === secondValue) {
         return 0;
      }

      return firstValue < secondValue ? -1 : 1;
   }

   /**
    * Memeriksa apakah dua nilai dianggap sama oleh fungsi pembanding aktif.
    *
    * @param {any} firstValue Nilai pertama.
    * @param {any} secondValue Nilai kedua.
    * @returns {boolean} Bernilai `true` jika kedua nilai sama.
    */
   equal(firstValue, secondValue) {
      return this.compare(firstValue, secondValue) === 0;
   }

   /**
    * Memeriksa apakah `firstValue` lebih kecil dari `secondValue`.
    *
    * @param {any} firstValue Nilai pertama.
    * @param {any} secondValue Nilai kedua.
    * @returns {boolean} Bernilai `true` jika nilai pertama lebih kecil.
    */
   lessThan(firstValue, secondValue) {
      return this.compare(firstValue, secondValue) < 0;
   }

   /**
    * Memeriksa apakah `firstValue` lebih besar dari `secondValue`.
    *
    * @param {any} firstValue Nilai pertama.
    * @param {any} secondValue Nilai kedua.
    * @returns {boolean} Bernilai `true` jika nilai pertama lebih besar.
    */
   greaterThan(firstValue, secondValue) {
      return this.compare(firstValue, secondValue) > 0;
   }

   /**
    * Memeriksa apakah `firstValue` lebih kecil atau sama dengan `secondValue`.
    *
    * @param {any} firstValue Nilai pertama.
    * @param {any} secondValue Nilai kedua.
    * @returns {boolean} Bernilai `true` jika lebih kecil atau sama dengan.
    */
   lessThanOrEqual(firstValue, secondValue) {
      return this.lessThan(firstValue, secondValue) || this.equal(firstValue, secondValue);
   }

   /**
    * Memeriksa apakah `firstValue` lebih besar atau sama dengan `secondValue`.
    *
    * @param {any} firstValue Nilai pertama.
    * @param {any} secondValue Nilai kedua.
    * @returns {boolean} Bernilai `true` jika lebih besar atau sama dengan.
    */
   greaterThanOrEqual(firstValue, secondValue) {
      return this.greaterThan(firstValue, secondValue) || this.equal(firstValue, secondValue);
   }

   /**
    * Membalikkan arah perbandingan aktif sehingga urutan naik menjadi turun.
    *
    * @returns {void}
    */
   reverse() {
      const originalCompare = this.compare;
      this.compare = (firstValue, secondValue) => originalCompare(secondValue, firstValue);
   }
}
