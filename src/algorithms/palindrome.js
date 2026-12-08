/**
 * Memeriksa apakah sebuah string adalah palindrom dengan membuat salinan terbaliknya.
 * Pendekatan dasar yang sederhana untuk menjelaskan trade-off pembalikan string.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(n) untuk menyimpan string hasil pembalikan.
 *
 * @param {string} inputText - Teks yang akan dievaluasi sebagai palindrom.
 * @returns {boolean} `true` jika `inputText` terbaca sama dari depan maupun belakang.
 */
export function isPalindromeReverse(inputText) {
   let reversedText = "";
   for (let index = inputText.length - 1; index >= 0; index -= 1) {
      reversedText += inputText[index];
   }

   return reversedText === inputText;
}

/**
 * Memeriksa apakah sebuah string adalah palindrom menggunakan dua pointer dari kiri dan kanan.
 * Menjadi pendekatan pilihan dalam wawancara karena mencapai ruang tambahan optimal O(1)
 * tanpa mengalokasikan salinan string terbalik.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(1)
 *
 * @param {string} inputText - Teks yang akan dievaluasi sebagai palindrom.
 * @returns {boolean} `true` jika `inputText` terbaca sama dari depan maupun belakang.
 */
export function isPalindromeTwoPointer(inputText) {
   let leftIndex = 0;
   let rightIndex = inputText.length - 1;

   while (leftIndex < rightIndex) {
      if (inputText[leftIndex] !== inputText[rightIndex]) {
         return false;
      }
      leftIndex += 1;
      rightIndex -= 1;
   }

   return true;
}

/**
 * Memeriksa apakah sebuah string adalah palindrom secara rekursif dengan membandingkan pasangan karakter simetris.
 * Mendemonstrasikan penyederhanaan masalah secara rekursif dari tepi luar menuju tengah.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(n) karena penggunaan call stack rekursi.
 *
 * @param {string} inputText - Teks yang akan dievaluasi sebagai palindrom.
 * @param {number} [leftIndex=0] - Indeks batas kiri saat ini yang sedang dibandingkan.
 * @returns {boolean} `true` jika `inputText` terbaca sama dari depan maupun belakang.
 */
export function isPalindromeRecursive(inputText, leftIndex = 0) {
   const rightIndex = inputText.length - 1 - leftIndex;

   if (leftIndex >= rightIndex) {
      return true;
   }

   if (inputText[leftIndex] !== inputText[rightIndex]) {
      return false;
   }

   return isPalindromeRecursive(inputText, leftIndex + 1);
}

/**
 * Memeriksa apakah sebuah frasa adalah palindrom setelah menormalisasi huruf besar/kecil,
 * spasi, dan karakter non-alfanumerik (contoh: `"A man, a plan, a canal: Panama"`).
 * Mendelegasikan pengecekan simetri ke `isPalindromeTwoPointer`.
 *
 * Kompleksitas Waktu: O(n)
 * Kompleksitas Ruang: O(n) untuk string alfanumerik hasil normalisasi.
 *
 * @param {string} inputText - Frasa atau kalimat mentah yang akan dinormalisasi dan dievaluasi.
 * @returns {boolean} `true` jika teks hasil normalisasi adalah palindrom.
 */
export function isNormalizedPalindrome(inputText) {
   const normalizedText = inputText.toLowerCase().replace(/[^a-z0-9]/g, "");
   return isPalindromeTwoPointer(normalizedText);
}
