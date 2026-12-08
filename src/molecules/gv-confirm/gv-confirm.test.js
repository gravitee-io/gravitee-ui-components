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
import './gv-confirm';

describe('<gv-confirm>', () => {
  let page;
  let component;

  beforeEach(() => {
    page = new Page();
    component = page.create('gv-confirm');
    // the popover positions itself against the element that opens it
    component.appendChild(document.createElement('button'));
  });

  afterEach(() => {
    page.clear();
  });

  async function renderMessage(message) {
    component.message = message;
    await component.updateComplete;
    return component.shadowRoot.querySelector('.text');
  }

  test('should render only allowed markup from the message', async () => {
    const text = await renderMessage('Transfer to <img src="x" onerror="ignored()">?');

    expect(text.querySelector('img')).not.toBeNull();
    expect(text.querySelector('img').hasAttribute('onerror')).toEqual(false);
  });

  test('should keep basic formatting from the message', async () => {
    const text = await renderMessage('Are you sure?<br><b>This cannot be undone.</b>');

    expect(text.querySelector('b').textContent).toEqual('This cannot be undone.');
    expect(text.querySelector('br')).not.toBeNull();
  });
});
