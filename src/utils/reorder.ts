/**
 * Returns a new array with the item at `fromIndex` moved to `toIndex`.
 * Does not mutate the original array.
 */
export function reorder<T>(
   items: readonly T[],
   fromIndex: number,
   toIndex: number,
): T[] {
   if (
      !Number.isInteger(fromIndex) ||
      !Number.isInteger(toIndex) ||
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= items.length ||
      toIndex >= items.length
   ) {
      return [...items];
   }

   const nextItems = [...items];
   const removed = nextItems.splice(fromIndex, 1);
   nextItems.splice(toIndex, 0, ...removed);

   return nextItems;
}
