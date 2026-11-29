import { createContext, useContext } from 'react';

export type DropPosition = 'before' | 'after';

export interface SortableContextValue {
   draggedIndex: number | null;
   overIndex: number | null;
   disabled: boolean;
   itemCount: number;
   startDrag: (index: number) => void;
   dragOver: (index: number) => boolean;
   dragLeave: (index: number) => void;
   dropOn: (index: number) => boolean;
   endDrag: () => void;
   moveItem: (fromIndex: number, toIndex: number) => void;
}

export const SortableContext = createContext<SortableContextValue | null>(null);

export function useSortableContext(): SortableContextValue {
   const context = useContext(SortableContext);

   if (!context) {
      throw new Error(
         'SortableItem must be used inside a <Sortable> component.',
      );
   }

   return context;
}
