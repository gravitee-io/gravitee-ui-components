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
import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { Page } from '../../../testing/lib/test-utils';
import './gv-promote';

describe('<gv-promote>', () => {
  let page;
  let component;

  beforeEach(() => {
    page = new Page();
    component = page.create('gv-promote');
  });

  afterEach(() => {
    page.clear();
  });

  async function renderDescription(description) {
    component.item = { name: 'My API', description };
    await component.updateComplete;
    // the item is resolved asynchronously before it is rendered
    await new Promise((resolve) => setTimeout(resolve));
    await component.updateComplete;
    return component.shadowRoot.querySelector('.description');
  }

  test('should render only allowed markup from the description', async () => {
    const description = await renderDescription('Hello <img src="x" onerror="ignored()">');

    expect(description.querySelector('img')).not.toBeNull();
    expect(description.querySelector('img').hasAttribute('onerror')).toEqual(false);
  });

  test('should keep basic formatting from the description', async () => {
    const description = await renderDescription('<b>Bold</b><br>next line');

    expect(description.querySelector('b').textContent).toEqual('Bold');
    expect(description.querySelector('br')).not.toBeNull();
  });

  test('should render only allowed markup from a truncated description', async () => {
    component.limit = 50;
    const description = await renderDescription(`<img src="x" onerror="ignored()">${'a'.repeat(100)}`);

    expect(description.querySelector('img').hasAttribute('onerror')).toEqual(false);
    expect(description.textContent).toEqual(`${'a'.repeat(50 - '<img src="x" onerror="ignored()">'.length)}...`);
  });
});
