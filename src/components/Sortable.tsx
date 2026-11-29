import {
   useCallback,
   useMemo,
   useRef,
   useState,
   type ComponentPropsWithRef,
   type DragEvent,
} from 'react';
import {
   SortableContext,
   type SortableContextValue,
} from '../context/SortableContext.js';
import { reorder } from '../utils/reorder.js';

export interface SortableProps<T>
   extends Omit<ComponentPropsWithRef<'ul'>, 'onChange'> {
   items: readonly T[];
   onChange: (items: T[]) => void;
   disabled?: boolean;
}

export function Sortable<T>({
   items,
   onChange,
   disabled = false,
   children,
   onDragLeave,
   ...rest
}: SortableProps<T>) {
   const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
   const [overIndex, setOverIndex] = useState<number | null>(null);
   const draggedIndexRef = useRef<number | null>(null);

   const resetDragState = useCallback(() => {
      draggedIndexRef.current = null;
      setDraggedIndex(null);
      setOverIndex(null);
   }, []);

   const moveItem = useCallback(
      (fromIndex: number, toIndex: number) => {
         if (disabled || fromIndex === toIndex) {
            return;
         }

         if (
            fromIndex < 0 ||
            toIndex < 0 ||
            fromIndex >= items.length ||
            toIndex >= items.length
         ) {
            return;
         }

         onChange(reorder(items, fromIndex, toIndex));
      },
      [disabled, items, onChange],
   );

   const startDrag = useCallback(
      (index: number) => {
         if (disabled) {
            return;
         }

         draggedIndexRef.current = index;
         setDraggedIndex(index);
         setOverIndex(index);
      },
      [disabled],
   );

   const dragOver = useCallback(
      (index: number): boolean => {
         if (disabled || draggedIndexRef.current === null) {
            return false;
         }

         setOverIndex((current) => (current === index ? current : index));
         return true;
      },
      [disabled],
   );

   const dragLeave = useCallback((index: number) => {
      setOverIndex((current) => (current === index ? null : current));
   }, []);

   const dropOn = useCallback(
      (targetIndex: number): boolean => {
         const fromIndex = draggedIndexRef.current;
         resetDragState();

         if (fromIndex === null) {
            return false;
         }

         moveItem(fromIndex, targetIndex);
         return true;
      },
      [moveItem, resetDragState],
   );

   const contextValue = useMemo<SortableContextValue>(
      () => ({
         draggedIndex,
         overIndex,
         disabled,
         itemCount: items.length,
         startDrag,
         dragOver,
         dragLeave,
         dropOn,
         endDrag: resetDragState,
         moveItem,
      }),
      [
         disabled,
         dragLeave,
         dragOver,
         draggedIndex,
         dropOn,
         items.length,
         moveItem,
         overIndex,
         resetDragState,
         startDrag,
      ],
   );

   function handleDragLeave(event: DragEvent<HTMLUListElement>) {
      onDragLeave?.(event);

      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
         setOverIndex(null);
      }
   }

   return (
      <SortableContext value={contextValue}>
         <ul
            {...rest}
            data-sorting={!disabled && draggedIndex !== null ? '' : undefined}
            data-disabled={disabled ? '' : undefined}
            onDragLeave={handleDragLeave}
         >
            {children}
         </ul>
      </SortableContext>
   );
}
