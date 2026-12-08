# JavaScript Code Interview

Kumpulan implementasi algoritma, struktur data, dan pola pemrograman JavaScript yang paling sering muncul pada technical coding interview. Seluruh modul ditulis menggunakan **ES Modules** (`import`/`export`), terdokumentasi dengan JSDoc, menerapkan penamaan variabel yang deskriptif, serta dilengkapi unit test menggunakan **Bun Test Runner** (`bun:test`).

## Prasyarat

- [Bun](https://bun.sh/) v1.x atau lebih baru

## Struktur Direktori

```text
javascript-code-interview/
├── package.json
├── readme.md
└── src/
    ├── algorithms/
    │   ├── anagram.js
    │   ├── anagram.test.js
    │   ├── binary-search.js
    │   ├── binary-search.test.js
    │   ├── factorial.js
    │   ├── factorial.test.js
    │   ├── fibonacci.js
    │   ├── fibonacci.test.js
    │   ├── fizz-buzz.js
    │   ├── fizz-buzz.test.js
    │   ├── merge-sort.js
    │   ├── merge-sort.test.js
    │   ├── palindrome.js
    │   ├── palindrome.test.js
    │   ├── prime-number.js
    │   ├── prime-number.test.js
    │   ├── quick-sort.js
    │   ├── quick-sort.test.js
    │   ├── sliding-window.js
    │   ├── sliding-window.test.js
    │   ├── two-sum.js
    │   └── two-sum.test.js
    ├── data-structures/
    │   ├── binary-search-tree.js
    │   ├── binary-search-tree.test.js
    │   ├── linked-list.js
    │   ├── linked-list.test.js
    │   ├── lru-cache.js
    │   ├── lru-cache.test.js
    │   ├── queue.js
    │   ├── queue.test.js
    │   ├── stack.js
    │   └── stack.test.js
    ├── javascript-patterns/
    │   ├── debounce-throttle.js
    │   ├── debounce-throttle.test.js
    │   ├── deep-clone.js
    │   ├── deep-clone.test.js
    │   ├── memoize-curry.js
    │   ├── memoize-curry.test.js
    │   ├── promise-utilities.js
    │   └── promise-utilities.test.js
    └── utils/
        ├── comparator.js
        └── comparator.test.js
```

## Indeks Topik & Kompleksitas

### 1. Algorithms (`src/algorithms/`)

| Modul | Deskripsi | Time Complexity | Space Complexity |
| :--- | :--- | :--- | :--- |
| `anagram.js` | Memeriksa apakah dua string merupakan anagram menggunakan peta frekuensi karakter. | $O(n)$ | $O(k)$ |
| `binary-search.js` | Pencarian elemen pada array terurut dengan membagi rentang pencarian menjadi dua. | $O(\log n)$ | $O(1)$ iteratif / $O(\log n)$ rekursif |
| `factorial.js` | Menghitung faktorial $n!$ (iteratif dan rekursif) beserta validasi input. | $O(n)$ | $O(1)$ iteratif / $O(n)$ rekursif |
| `fibonacci.js` | Menghitung suku ke-$n$ barisan Fibonacci dengan pendekatan iteratif / memoization. | $O(n)$ | $O(1)$ iteratif / $O(n)$ memoized |
| `fizz-buzz.js` | Menghasilkan deret klasik FizzBuzz berbasis aturan (Open/Closed Principle). | $O(n)$ | $O(n)$ |
| `merge-sort.js` | Pengurutan divide-and-conquer yang stabil tanpa memutasi array asal, mendukung `Comparator`. | $O(n \log n)$ | $O(n)$ |
| `palindrome.js` | Memeriksa apakah string simetris (reverse, two-pointer, rekursif, dan normalisasi alfanumerik). | $O(n)$ | $O(1)$ two-pointer / $O(n)$ reverse |
| `prime-number.js` | Pengujian bilangan prima hingga $\sqrt{n}$ dan Sieve of Eratosthenes. | $O(\sqrt{n})$ / $O(n \log \log n)$ | $O(1)$ / $O(n)$ |
| `quick-sort.js` | Pengurutan partisi 3-arah tanpa memutasi array asal, mendukung `Comparator`. | $O(n \log n)$ rata-rata (worst $O(n^2)$) | $O(n)$ |
| `sliding-window.js` | Pola jendela geser untuk subarray/substring optimal tanpa nested loop. | $O(n)$ | $O(1)$ – $O(k)$ |
| `two-sum.js` | Mencari dua indeks angka yang jumlahnya sama dengan target menggunakan `Map`. | $O(n)$ | $O(n)$ |

### 2. Data Structures (`src/data-structures/`)

| Modul | Deskripsi | Time Complexity (Rata-rata) | Space Complexity |
| :--- | :--- | :--- | :--- |
| `binary-search-tree.js` | Pohon pencarian biner (insert, search, traversal, min/max). | $O(\log n)$ (worst $O(n)$) | $O(n)$ |
| `linked-list.js` | Singly linked list dengan operasi append, prepend, delete, find, dan reverse. | $O(1)$ head / $O(n)$ search | $O(n)$ |
| `lru-cache.js` | Least Recently Used Cache dengan kapasitas tetap (`get` & `put`). | $O(1)$ | $O(\text{capacity})$ |
| `queue.js` | Struktur data FIFO (First-In, First-Out) dengan enqueue, dequeue, dan peek. | $O(1)$ | $O(n)$ |
| `stack.js` | Struktur data LIFO (Last-In, First-Out) dengan push, pop, dan peek. | $O(1)$ | $O(n)$ |

### 3. JavaScript Patterns (`src/javascript-patterns/`)

| Modul | Deskripsi | Time Complexity | Space Complexity |
| :--- | :--- | :--- | :--- |
| `debounce-throttle.js` | `debounce` (dengan `.cancel()`) dan `throttle` untuk kontrol laju eksekusi event. | $O(1)$ per panggilan | $O(1)$ |
| `deep-clone.js` | `deepClone` rekursif mendukung primitif, array, object, `Date`, `RegExp`, `Map`, `Set`, symbol, dan circular reference (`WeakMap`). | $O(n)$ terhadap jumlah node | $O(n)$ |
| `memoize-curry.js` | `memoize` (caching hasil berbasis `keyResolver` & `Map`) dan `curry` (partial application). | $O(1)$ cache hit / $O(k)$ curry | $O(m)$ cache / $O(k)$ argumen |
| `promise-utilities.js` | Implementasi kustom `promiseAll`, `promiseRace`, `delay`, dan `retryWithBackoff` (exponential backoff). | $O(n)$ koordinasi promise | $O(n)$ untuk `promiseAll` |

### 4. Utilities (`src/utils/`)

| Modul | Deskripsi | Time Complexity | Space Complexity |
| :--- | :--- | :--- | :--- |
| `comparator.js` | Kelas `Comparator` generik untuk memisahkan logika perbandingan nilai dari algoritma dan struktur data. | $O(1)$ per perbandingan | $O(1)$ |

## Menjalankan Unit Test

Gunakan Bun untuk menjalankan seluruh atau sebagian test suite:

```bash
# Menjalankan semua test di seluruh repositori
bun test

# Menjalankan test berdasarkan kategori
bun run test:algorithms
bun run test:data-structures
bun run test:patterns
bun run test:utils

# Menjalankan satu file test tertentu
bun test src/javascript-patterns/deep-clone.test.js
```
