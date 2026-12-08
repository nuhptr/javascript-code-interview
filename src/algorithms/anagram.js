/**
 * Menentukan apakah dua string merupakan anagram persis menggunakan peta frekuensi karakter.
 * Menghindari pengurutan O(n log n) dengan menghitung kemunculan karakter pada string pertama
 * lalu menguranginya berdasarkan karakter pada string kedua.
 *
 * Kompleksitas Waktu: O(n) dengan `n` adalah panjang string masukan.
 * Kompleksitas Ruang: O(k) dengan `k` adalah jumlah karakter unik.
 *
 * @param {string} firstText - String kandidat pertama.
 * @param {string} secondText - String kandidat kedua.
 * @returns {boolean} `true` jika kedua string memiliki jumlah kemunculan karakter yang sama persis.
 */
export function areAnagrams(firstText, secondText) {
   if (firstText.length !== secondText.length) {
      return false;
   }

   const characterCounts = new Map();
   for (const character of firstText) {
      const currentCount = characterCounts.get(character) ?? 0;
      characterCounts.set(character, currentCount + 1);
   }

   for (const character of secondText) {
      const remainingCount = characterCounts.get(character);
      if (!remainingCount) {
         return false;
      }

      characterCounts.set(character, remainingCount - 1);
   }

   return true;
}

/**
 * Membangun kunci tanda tangan anagram kanonis untuk sebuah kata dengan mengurutkan karakternya.
 * Kata-kata yang saling anagram akan menghasilkan kunci tanda tangan yang identik.
 *
 * Kompleksitas Waktu: O(m log m) dengan `m` adalah panjang `word`.
 * Kompleksitas Ruang: O(m).
 *
 * @param {string} word - Kata masukan yang akan diubah menjadi kunci kelompok kanonis.
 * @returns {string} Tanda tangan karakter terurut yang mewakili kelas anagram kata tersebut.
 */
function buildAnagramSignature(word) {
   return Array.from(word).sort().join("");
}

/**
 * Mengelompokkan daftar kata ke dalam beberapa wadah yang masing-masing berisi kata-kata yang saling anagram.
 * Menyelesaikan soal wawancara klasik "Group Anagrams" sambil mempertahankan urutan kata asli
 * di dalam setiap kelompok.
 *
 * Kompleksitas Waktu: O(n * m log m) dengan `n` adalah jumlah kata dan `m` panjang kata maksimum.
 * Kompleksitas Ruang: O(n * m) untuk menyimpan kelompok kata dan kunci tanda tangan.
 *
 * @param {string[]} wordList - Kumpulan kata yang akan dikelompokkan ke dalam wadah anagram.
 * @returns {string[][]} Array berisi kelompok-kelompok kata anagram.
 */
export function groupAnagrams(wordList) {
   const anagramBuckets = new Map();

   for (const word of wordList) {
      const signature = buildAnagramSignature(word);
      const existingBucket = anagramBuckets.get(signature);

      if (existingBucket) {
         existingBucket.push(word);
      } else {
         anagramBuckets.set(signature, [word]);
      }
   }

   return Array.from(anagramBuckets.values());
}
