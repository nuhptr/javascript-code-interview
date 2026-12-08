/**
 * Menentukan apakah suatu bilangan merupakan bilangan prima menggunakan pembagian percobaan yang dioptimalkan.
 * Mengeliminasi bilangan bukan bulat, nilai di bawah 2, dan kelipatan genap sebelum memeriksa pembagi ganjil
 * hingga `Math.sqrt(candidateNumber)`.
 *
 * Kompleksitas Waktu: O(sqrt(n))
 * Kompleksitas Ruang: O(1)
 *
 * @param {number} candidateNumber - Bilangan yang akan diuji keprimaannya.
 * @returns {boolean} `true` jika `candidateNumber` adalah bilangan prima, selain itu `false`.
 */
export function isPrimeNumber(candidateNumber) {
   if (!Number.isInteger(candidateNumber) || candidateNumber < 2) {
      return false;
   }

   if (candidateNumber === 2) {
      return true;
   }

   if (candidateNumber % 2 === 0) {
      return false;
   }

   const squareRootBound = Math.floor(Math.sqrt(candidateNumber));
   for (let divisor = 3; divisor <= squareRootBound; divisor += 2) {
      if (candidateNumber % divisor === 0) {
         return false;
      }
   }

   return true;
}

/**
 * Mencari semua bilangan prima yang kurang dari atau sama dengan `upperLimit` menggunakan Sieve of Eratosthenes.
 * Menandai kelipatan bilangan komposit secara efisien mulai dari kuadrat setiap bilangan prima.
 *
 * Kompleksitas Waktu: O(n log log n)
 * Kompleksitas Ruang: O(n)
 *
 * @param {number} upperLimit - Batas atas inklusif pencarian bilangan prima.
 * @returns {number[]} Daftar menaik seluruh bilangan prima hingga `upperLimit`.
 */
export function findPrimesUpTo(upperLimit) {
   if (upperLimit < 2) {
      return [];
   }

   const integerLimit = Math.floor(upperLimit);
   const primalityFlags = new Array(integerLimit + 1).fill(true);
   primalityFlags[0] = false;
   primalityFlags[1] = false;

   const sieveBound = Math.floor(Math.sqrt(integerLimit));
   for (let candidate = 2; candidate <= sieveBound; candidate += 1) {
      if (!primalityFlags[candidate]) {
         continue;
      }

      for (let multiple = candidate * candidate; multiple <= integerLimit; multiple += candidate) {
         primalityFlags[multiple] = false;
      }
   }

   const discoveredPrimes = [];
   for (let numberValue = 2; numberValue <= integerLimit; numberValue += 1) {
      if (primalityFlags[numberValue]) {
         discoveredPrimes.push(numberValue);
      }
   }

   return discoveredPrimes;
}
