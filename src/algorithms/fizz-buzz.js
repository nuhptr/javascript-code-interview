/**
 * Aturan keterbagian FizzBuzz bawaan yang dievaluasi secara berurutan.
 * Memperluas atau mengganti daftar aturan ini mendukung prinsip Open/Closed
 * tanpa perlu mengubah logika evaluasi inti.
 *
 * @type {ReadonlyArray<{ divisor: number, label: string }>}
 */
export const DEFAULT_FIZZ_BUZZ_RULES = Object.freeze([
   Object.freeze({ divisor: 3, label: "Fizz" }),
   Object.freeze({ divisor: 5, label: "Buzz" }),
]);

/**
 * Mengevaluasi satu bilangan bulat terhadap daftar aturan keterbagian yang berurutan.
 * Menyelesaikan soal wawancara klasik FizzBuzz sekaligus tetap terbuka untuk aturan kustom
 * (seperti menambahkan `{ divisor: 7, label: "Bazz" }`) tanpa mengubah kode inti.
 *
 * Kompleksitas Waktu: O(r) di mana `r` adalah jumlah aturan.
 * Kompleksitas Ruang: O(r) untuk penggabungan label yang cocok.
 *
 * @param {number} currentNumber - Bilangan bulat yang akan dievaluasi.
 * @param {ReadonlyArray<{ divisor: number, label: string }>} [rules=DEFAULT_FIZZ_BUZZ_RULES] - Daftar aturan keterbagian berurutan.
 * @returns {string | number} Gabungan label dari pembagi yang cocok, atau `currentNumber` jika tidak ada aturan yang cocok.
 */
export function evaluateFizzBuzzNumber(currentNumber, rules = DEFAULT_FIZZ_BUZZ_RULES) {
   let outputLabel = "";

   for (const rule of rules) {
      if (rule.divisor !== 0 && currentNumber % rule.divisor === 0) {
         outputLabel += rule.label;
      }
   }

   return outputLabel.length > 0 ? outputLabel : currentNumber;
}

/**
 * Menghasilkan deret FizzBuzz dari `1` hingga `upperLimit` secara inklusif.
 * Berguna untuk menampilkan hasil sekaligus atau menguji output FizzBuzz hingga batas tertentu.
 *
 * Kompleksitas Waktu: O(n * r) di mana `n` adalah `upperLimit` dan `r` adalah jumlah aturan.
 * Kompleksitas Ruang: O(n) untuk array deret yang dihasilkan.
 *
 * @param {number} upperLimit - Batas atas inklusif dari deret.
 * @param {ReadonlyArray<{ divisor: number, label: string }>} [rules=DEFAULT_FIZZ_BUZZ_RULES] - Daftar aturan keterbagian berurutan.
 * @returns {Array<string | number>} Daftar hasil evaluasi FizzBuzz dari `1` sampai `upperLimit`.
 */
export function generateFizzBuzzSequence(upperLimit, rules = DEFAULT_FIZZ_BUZZ_RULES) {
   if (upperLimit < 1) {
      return [];
   }

   const sequence = [];
   for (let currentNumber = 1; currentNumber <= upperLimit; currentNumber += 1) {
      sequence.push(evaluateFizzBuzzNumber(currentNumber, rules));
   }

   return sequence;
}
