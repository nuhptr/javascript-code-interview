/**
 * Melakukan salinan mendalam (deep clone) secara rekursif terhadap `sourceValue`,
 * menghasilkan salinan independen tanpa referensi mutable yang saling berbagi.
 *
 * Use-case: Menyalin state bersarang, objek konfigurasi, atau struktur graf yang memiliki
 * referensi melingkar (circular reference) secara aman tanpa memodifikasi data asli.
 *
 * Tipe yang didukung dan edge cases:
 * - Nilai primitif (`string`, `number`, `boolean`, `bigint`, `symbol`), `null`, `undefined`, dan fungsi dikembalikan langsung.
 * - Instance `Date` dan `RegExp` (termasuk flags dan `lastIndex`) disalin sebagai instance baru.
 * - `Array`, `Map`, `Set`, serta objek biasa maupun objek ber-prototype disalin secara rekursif.
 * - Referensi melingkar dan bersama dilacak dengan `seenReferences` (`WeakMap`) untuk mencegah rekursi tak terbatas.
 * - Properti own enumerable bertipe string maupun symbol pada objek tetap dipertahankan.
 *
 * @template ValueType
 * @param {ValueType} sourceValue - Nilai yang akan di-deep-clone.
 * @param {WeakMap<object, any>} [seenReferences=new WeakMap()] - Pelacak referensi internal untuk graf melingkar.
 * @returns {ValueType} Salinan mendalam dari `sourceValue`.
 */
export function deepClone(sourceValue, seenReferences = new WeakMap()) {
   if (sourceValue === null || typeof sourceValue !== "object") {
      return sourceValue;
   }

   if (seenReferences.has(sourceValue)) {
      return seenReferences.get(sourceValue);
   }

   if (sourceValue instanceof Date) {
      return new Date(sourceValue.getTime());
   }

   if (sourceValue instanceof RegExp) {
      const clonedRegExp = new RegExp(sourceValue.source, sourceValue.flags);
      clonedRegExp.lastIndex = sourceValue.lastIndex;
      return clonedRegExp;
   }

   if (sourceValue instanceof Map) {
      const clonedMap = new Map();
      seenReferences.set(sourceValue, clonedMap);

      for (const [entryKey, entryValue] of sourceValue.entries()) {
         const clonedKey = deepClone(entryKey, seenReferences);
         const clonedValue = deepClone(entryValue, seenReferences);
         clonedMap.set(clonedKey, clonedValue);
      }

      return clonedMap;
   }

   if (sourceValue instanceof Set) {
      const clonedSet = new Set();
      seenReferences.set(sourceValue, clonedSet);

      for (const entryValue of sourceValue.values()) {
         clonedSet.add(deepClone(entryValue, seenReferences));
      }

      return clonedSet;
   }

   if (Array.isArray(sourceValue)) {
      const clonedArray = [];
      seenReferences.set(sourceValue, clonedArray);

      for (let elementIndex = 0; elementIndex < sourceValue.length; elementIndex += 1) {
         clonedArray[elementIndex] = deepClone(sourceValue[elementIndex], seenReferences);
      }

      return clonedArray;
   }

   const clonedObject = Object.create(Object.getPrototypeOf(sourceValue));
   seenReferences.set(sourceValue, clonedObject);

   const enumerableStringKeys = Object.keys(sourceValue);
   for (const propertyKey of enumerableStringKeys) {
      clonedObject[propertyKey] = deepClone(sourceValue[propertyKey], seenReferences);
   }

   const ownSymbolKeys = Object.getOwnPropertySymbols(sourceValue);
   for (const symbolKey of ownSymbolKeys) {
      if (Object.prototype.propertyIsEnumerable.call(sourceValue, symbolKey)) {
         clonedObject[symbolKey] = deepClone(sourceValue[symbolKey], seenReferences);
      }
   }

   return clonedObject;
}
