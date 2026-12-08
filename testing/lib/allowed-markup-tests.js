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

const DROPPED_MARKUP = '<img src="x" onerror="ignored()">';

/**
 * Tests a component that renders the HTML it is given.
 *
 * @param tagName the component to create
 * @param render sets the HTML on the component and resolves with the element it is rendered in
 * @param setup prepares the component before its first render
 * @param truncates whether the component cuts the HTML at its `limit`
 */
export function testAllowedMarkup({ tagName, render, setup = () => {}, truncates = false }) {
  let page;
  let component;

  beforeEach(() => {
    page = new Page();
    component = page.create(tagName);
    setup(component);
  });

  afterEach(() => {
    page.clear();
  });

  test('should render only allowed markup', async () => {
    const container = await render(component, `Hello ${DROPPED_MARKUP}`);

    expect(container.querySelector('img')).not.toBeNull();
    expect(container.querySelector('img').hasAttribute('onerror')).toEqual(false);
  });

  test('should keep basic formatting', async () => {
    const container = await render(component, '<b>Bold</b><br>next line');

    expect(container.querySelector('b').textContent).toEqual('Bold');
    expect(container.querySelector('br')).not.toBeNull();
  });

  if (truncates) {
    test('should render only allowed markup from truncated content', async () => {
      component.limit = 50;
      const container = await render(component, `${DROPPED_MARKUP}${'a'.repeat(100)}`);

      expect(container.querySelector('img').hasAttribute('onerror')).toEqual(false);
      expect(container.textContent).toEqual(`${'a'.repeat(50 - DROPPED_MARKUP.length)}...`);
    });
  }
}

/**
 * Renders the HTML as the description of the item of a component, and resolves with the element matching the selector.
 */
export function renderItemDescription(selector) {
  return async (component, description) => {
    component.item = { name: 'Item', description };
    await component.updateComplete;
    // the item is resolved asynchronously before it is rendered
    await new Promise((resolve) => setTimeout(resolve));
    await component.updateComplete;
    return component.shadowRoot.querySelector(selector);
  };
}
