import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Sortable, SortableItem, reorder } from '../dist/index.js';

describe('reorder', () => {
   it('moves an item downward without mutating the original array', () => {
      const original = ['a', 'b', 'c', 'd'];
      const result = reorder(original, 0, 2);

      assert.deepEqual(result, ['b', 'c', 'a', 'd']);
      assert.deepEqual(original, ['a', 'b', 'c', 'd']);
      assert.notEqual(result, original);
   });

   it('moves an item upward without mutating the original array', () => {
      const original = ['a', 'b', 'c', 'd'];
      const result = reorder(original, 3, 1);

      assert.deepEqual(result, ['a', 'd', 'b', 'c']);
      assert.deepEqual(original, ['a', 'b', 'c', 'd']);
   });

   it('returns a shallow copy unchanged when indices are equal or out of range', () => {
      const original = [1, 2, 3];

      assert.deepEqual(reorder(original, 1, 1), [1, 2, 3]);
      assert.deepEqual(reorder(original, -1, 2), [1, 2, 3]);
      assert.deepEqual(reorder(original, 0, 5), [1, 2, 3]);
      assert.deepEqual(reorder(original, 0.5, 2), [1, 2, 3]);
      assert.deepEqual(reorder([], 0, 0), []);
   });

   it('preserves undefined entries when reordering', () => {
      const original = [undefined, 'a', 'b'];
      const result = reorder(original, 0, 2);

      assert.deepEqual(result, ['a', 'b', undefined]);
   });
});

describe('Sortable and SortableItem', () => {
   it('throws a clear error when SortableItem is rendered outside Sortable', () => {
      assert.throws(
         () =>
            renderToStaticMarkup(
               createElement(SortableItem, { index: 0 }, 'Orphan item'),
            ),
         /SortableItem must be used inside a <Sortable> component\./,
      );
   });

   it('renders semantic list markup with draggable and accessibility attributes', () => {
      const items = ['Primera', 'Segunda'];
      const html = renderToStaticMarkup(
         createElement(
            Sortable,
            {
               items,
               onChange: () => {},
               className: 'custom-list',
               'aria-label': 'Tareas',
            },
            items.map((label, index) =>
               createElement(
                  SortableItem,
                  { key: label, index, className: 'custom-item' },
                  label,
               ),
            ),
         ),
      );

      assert.match(html, /<ul class="custom-list" aria-label="Tareas">/);
      assert.match(
         html,
         /<li class="custom-item" draggable="true" tabindex="0" aria-roledescription="sortable item">Primera<\/li>/,
      );
      assert.match(
         html,
         /<li class="custom-item" draggable="true" tabindex="0" aria-roledescription="sortable item">Segunda<\/li>/,
      );
   });

   it('propagates disabled state from Sortable to all items', () => {
      const items = ['A', 'B'];
      const html = renderToStaticMarkup(
         createElement(
            Sortable,
            { items, onChange: () => {}, disabled: true },
            items.map((label, index) =>
               createElement(SortableItem, { key: label, index }, label),
            ),
         ),
      );

      assert.match(html, /<ul data-disabled="">/);
      assert.match(
         html,
         /<li draggable="false" aria-disabled="true" aria-roledescription="sortable item" data-disabled="">A<\/li>/,
      );
      assert.doesNotMatch(html, /tabindex="0"/);
   });

   it('supports disabling an individual SortableItem', () => {
      const items = ['Activa', 'Bloqueada'];
      const html = renderToStaticMarkup(
         createElement(
            Sortable,
            { items, onChange: () => {} },
            createElement(SortableItem, { key: 'Activa', index: 0 }, 'Activa'),
            createElement(
               SortableItem,
               { key: 'Bloqueada', index: 1, disabled: true },
               'Bloqueada',
            ),
         ),
      );

      assert.match(
         html,
         /<li draggable="true" tabindex="0" aria-roledescription="sortable item">Activa<\/li>/,
      );
      assert.match(
         html,
         /<li draggable="false" aria-disabled="true" aria-roledescription="sortable item" data-disabled="">Bloqueada<\/li>/,
      );
   });
});
