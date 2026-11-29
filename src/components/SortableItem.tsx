import type { ComponentPropsWithRef, DragEvent, KeyboardEvent } from 'react';
import {
   useSortableContext,
   type DropPosition,
} from '../context/SortableContext.js';

export interface SortableItemProps extends ComponentPropsWithRef<'li'> {
   index: number;
   disabled?: boolean;
}

export function SortableItem({
   index,
   disabled = false,
   children,
   tabIndex,
   onDragStart,
   onDragOver,
   onDragLeave,
   onDrop,
   onDragEnd,
   onKeyDown,
   'aria-roledescription': ariaRoleDescription,
   ...rest
}: SortableItemProps) {
   const {
      draggedIndex,
      overIndex,
      disabled: listDisabled,
      itemCount,
      startDrag,
      dragOver,
      dragLeave,
      dropOn,
      endDrag,
      moveItem,
   } = useSortableContext();

   const isDisabled = listDisabled || disabled;
   const isDragging = !isDisabled && draggedIndex === index;
   const dropPosition: DropPosition | null =
      !isDisabled &&
      draggedIndex !== null &&
      overIndex === index &&
      draggedIndex !== index
         ? draggedIndex < index
            ? 'after'
            : 'before'
         : null;

   function handleDragStart(event: DragEvent<HTMLLIElement>) {
      onDragStart?.(event);

      if (event.defaultPrevented || isDisabled) {
         return;
      }

      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', String(index));
      startDrag(index);
   }

   function handleDragOver(event: DragEvent<HTMLLIElement>) {
      onDragOver?.(event);

      if (event.defaultPrevented || isDisabled) {
         return;
      }

      if (dragOver(index)) {
         event.preventDefault();
         event.dataTransfer.dropEffect = 'move';
      }
   }

   function handleDragLeave(event: DragEvent<HTMLLIElement>) {
      onDragLeave?.(event);

      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
         dragLeave(index);
      }
   }

   function handleDrop(event: DragEvent<HTMLLIElement>) {
      onDrop?.(event);

      if (event.defaultPrevented || isDisabled) {
         return;
      }

      if (dropOn(index)) {
         event.preventDefault();
      }
   }

   function handleDragEnd(event: DragEvent<HTMLLIElement>) {
      onDragEnd?.(event);
      endDrag();
   }

   function handleKeyDown(event: KeyboardEvent<HTMLLIElement>) {
      onKeyDown?.(event);

      if (
         event.defaultPrevented ||
         isDisabled ||
         !event.altKey ||
         event.target !== event.currentTarget
      ) {
         return;
      }

      let targetIndex: number | null = null;

      if (event.key === 'ArrowUp' && index > 0) {
         targetIndex = index - 1;
      } else if (event.key === 'ArrowDown' && index < itemCount - 1) {
         targetIndex = index + 1;
      }

      if (targetIndex === null) {
         return;
      }

      event.preventDefault();
      const itemElement = event.currentTarget;
      moveItem(index, targetIndex);

      queueMicrotask(() => {
         if (itemElement.isConnected) {
            itemElement.focus();
         }
      });
   }

   return (
      <li
         {...rest}
         draggable={!isDisabled}
         tabIndex={tabIndex ?? (isDisabled ? undefined : 0)}
         aria-disabled={isDisabled || undefined}
         aria-roledescription={ariaRoleDescription ?? 'sortable item'}
         data-dragging={isDragging ? '' : undefined}
         data-drop-position={dropPosition ?? undefined}
         data-disabled={isDisabled ? '' : undefined}
         onDragStart={handleDragStart}
         onDragOver={handleDragOver}
         onDragLeave={handleDragLeave}
         onDrop={handleDrop}
         onDragEnd={handleDragEnd}
         onKeyDown={handleKeyDown}
      >
         {children}
      </li>
   );
}
