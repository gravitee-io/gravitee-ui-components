/*
 * Copyright (C) 2015 The Gravitee team (http://gravitee.io)
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *         http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { afterEach, beforeEach, expect, test } from '@jest/globals';
import { Page } from './test-utils';

const DROPPED_MARKUP = '<img src="x" onerror="track()">';

export function testSanitizesRenderedContent({ setContent, contentElement }) {
  test('should strip an event handler from content built from untrusted data', async () => {
    await setContent(DROPPED_MARKUP);

    const img = contentElement().querySelector('img');
    expect(img).not.toBeNull();
    expect(img.hasAttribute('onerror')).toBe(false);
  });

  test('should keep harmless markup in the content', async () => {
    await setContent('line1<br>text with <b>bold</b> markup');

    const html = contentElement().innerHTML;
    expect(html).toContain('<br>');
    expect(html).toContain('<b>bold</b>');
  });

  test('should drop a style tag that could hide or move sibling elements', async () => {
    await setContent('text<style>*{display:none}</style>');

    expect(contentElement().innerHTML).not.toContain('<style');
  });
}

export function testSanitizesDescriptionProperty({ tagName }) {
  let page;
  let component;

  beforeEach(() => {
    page = new Page();
    component = page.create(tagName);
  });

  afterEach(() => {
    page.clear();
  });

  async function setContent(description) {
    component.description = description;
    await component.updateComplete;
  }

  function descriptionElement() {
    return component.shadowRoot.querySelector('.description');
  }

  testSanitizesRenderedContent({ setContent, contentElement: descriptionElement });
}

export function testSanitizesItemDescription({ tagName, descriptionSelector, itemName, extraSetup, truncationLimit }) {
  let page;
  let component;

  beforeEach(() => {
    page = new Page();
    component = page.create(tagName);
  });

  afterEach(() => {
    page.clear();
  });

  function descriptionElement() {
    return component.shadowRoot.querySelector(descriptionSelector);
  }

  function setContent(description) {
    component._item = { name: itemName, description };
    extraSetup?.(component);
    return component.updateComplete;
  }

  testSanitizesRenderedContent({ setContent, contentElement: descriptionElement });

  if (truncationLimit != null) {
    test('should still truncate a long description', async () => {
      component.limit = truncationLimit;
      await setContent('a'.repeat(40));

      expect(descriptionElement().innerHTML).toContain('...');
    });

    // Kept markup and the dropped handler both sit inside the limit, so only the filler text
    // after them is cut.
    test('should sanitize a truncated description that contains markup', async () => {
      component.limit = 50;
      await setContent(`<b>bold</b>${DROPPED_MARKUP}${'a'.repeat(30)}`);

      const html = descriptionElement().innerHTML;
      expect(html).toContain('...');
      expect(html).toContain('<b>bold</b>');
      expect(html).not.toContain('onerror');
      expect(descriptionElement().textContent).not.toContain('<');
    });
  }
}
