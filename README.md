# sortable-react-ts

A minimal, zero-dependency, idiomatic drag-and-drop sortable list library built for **React 19** and **TypeScript**.

Designed to be simple to read, effortless to use, and strictly aligned with the official Rules of React—no heavy abstractions, no sensors/backends boilerplate, and no hidden DOM mutations.

## Highlights

- **Zero runtime dependencies** — only requires React 19 as a peer dependency; pure ESM with `"sideEffects": false` for optimal tree-shaking.
- **Idiomatic React 19 architecture** — zero `useEffect`, zero imperative `querySelectorAll`/`addEventListener` hacks, strictly controlled state, immutable array updates, and direct `ref` forwarding (no `forwardRef`).
- **Works with any array type `T[]`** — strings, numbers, objects, or domain models; no forced `id` shape or key-extractor boilerplate.
- **Unstyled by design** — exposes clean `data-*` attributes (`data-sorting`, `data-dragging`, `data-drop-position`, `data-disabled`) so you can style drag states with plain CSS, CSS Modules, or Tailwind.
- **Scoped per list** — multiple `<Sortable>` lists on the same page never interfere with each other, and external or text drags are safely ignored.
- **Accessible keyboard reordering** — focus any item and press `Alt + ↑` / `Alt + ↓` (`Option + ↑` / `↓` on macOS) to move it without hijacking normal scrolling or interactive elements inside items.
- **Full HTML & TypeScript support** — forwards all standard `<ul>` and `<li>` props and composes your custom event handlers without overwriting them.

## Installation

```bash
npm install sortable-react-ts
```

```bash
pnpm add sortable-react-ts
```

```bash
yarn add sortable-react-ts
```

> **Peer dependency:** `react >= 19.0.0` and `react-dom >= 19.0.0`.

## Quick Start

```tsx
import { useState } from 'react';
import { Sortable, SortableItem } from 'sortable-react-ts';

interface Task {
   id: string;
   title: string;
}

export function TaskList() {
   const [tasks, setTasks] = useState<Task[]>([
      { id: '1', title: 'Design the interface' },
      { id: '2', title: 'Implement components' },
      { id: '3', title: 'Write tests' },
   ]);

   return (
      <Sortable items={tasks} onChange={setTasks} className="task-list">
         {tasks.map((task, index) => (
            <SortableItem key={task.id} index={index} className="task-card">
               {task.title}
            </SortableItem>
         ))}
      </Sortable>
   );
}
```

`<Sortable>` is a **controlled component**: your component owns the list state, and `onChange` receives a brand-new reordered array whenever an item is dropped or moved via keyboard.

## Styling Drag States

`sortable-react-ts` ships with zero CSS so it fits seamlessly into any design system. Use the built-in `data-*` attributes to style active states and drop indicators:

```css
.task-list {
   display: grid;
   gap: 12px;
   margin: 0;
   padding: 0;
   list-style: none;
}

.task-card {
   position: relative;
   padding: 16px;
   border: 1px solid #e1e6ef;
   border-radius: 12px;
   background: #fff;
   cursor: grab;
}

.task-card[data-dragging] {
   opacity: 0.45;
   border-style: dashed;
}

.task-card[data-drop-position='before']::before,
.task-card[data-drop-position='after']::after {
   content: '';
   position: absolute;
   left: 12px;
   right: 12px;
   height: 3px;
   border-radius: 999px;
   background: #5665d2;
}

.task-card[data-drop-position='before']::before {
   top: -7px;
}

.task-card[data-drop-position='after']::after {
   bottom: -7px;
}
```

## Disabling Sorting

Disable the entire list or lock specific items in place:

```tsx
// Disable the entire list
<Sortable items={tasks} onChange={setTasks} disabled>
   ...
</Sortable>

// Lock a single item (cannot be dragged or dropped onto)
<SortableItem key={task.id} index={index} disabled={task.locked}>
   {task.title}
</SortableItem>
```

## API Reference

### `<Sortable>`

Controlled list container rendering a semantic `<ul>`. Accepts all native `<ul>` props (including `ref`), except `onChange`.

| Prop       | Type                   | Default | Description                                        |
| ---------- | ---------------------- | ------- | -------------------------------------------------- |
| `items`    | `readonly T[]`         | —       | Current list of items (single source of truth).    |
| `onChange` | `(items: T[]) => void` | —       | Called with a new reordered copy of `items`.       |
| `disabled` | `boolean`              | `false` | Disables drag-and-drop and keyboard reordering.    |

**`data-*` attributes on `<ul>`:**

- `data-sorting` — present while an item in this list is being dragged.
- `data-disabled` — present when `disabled` is `true`.

### `<SortableItem>`

Draggable list item rendering a semantic `<li>`. Must be used inside `<Sortable>` (throws a descriptive error otherwise). Accepts all native `<li>` props (including `ref`) and composes custom event handlers.

| Prop       | Type      | Default | Description                                            |
| ---------- | --------- | ------- | ------------------------------------------------------ |
| `index`    | `number`  | —       | Current zero-based index of the item within `items`.   |
| `disabled` | `boolean` | `false` | Disables dragging and dropping for this specific item. |

**Attributes on `<li>`:**

- `data-dragging` — present on the item currently being dragged.
- `data-drop-position` — `"before"` or `"after"` indicating the exact insertion position on drop.
- `data-disabled` — present when the item or parent `<Sortable>` is disabled.
- `aria-roledescription` — defaults to `"sortable item"` (can be overridden via props).
- `aria-disabled` — set to `true` when disabled.

**Keyboard shortcuts:**

- Focus an item (`Tab`) and press `Alt + ↑` or `Alt + ↓` to move it up or down while keeping focus on the moved item.

### `reorder(items, fromIndex, toIndex)`

Pure, immutable helper exported for convenience when you want to reorder arrays outside the component (e.g., in a reducer or custom action):

```ts
import { reorder } from 'sortable-react-ts';

const next = reorder(['a', 'b', 'c'], 0, 2);
// ['b', 'c', 'a'] (original array is not mutated)
```

## Development

```bash
npm run example    # Launch the local Vite demo
npm run typecheck  # Run strict TypeScript checks
npm run build      # Compile ESM output + .d.ts declarations to dist/
npm test           # Build and run unit tests (node:test)
```

## License

ISC
