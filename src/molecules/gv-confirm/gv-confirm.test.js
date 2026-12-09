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
import { testSanitizesRenderedContent } from '../../../testing/lib/sanitize-test-helpers';
import './gv-confirm';

describe('<gv-confirm>', () => {
  let page;
  let component;

  beforeEach(() => {
    page = new Page();
    component = page.create('gv-confirm');
    // gv-confirm always wraps a trigger element (e.g. a gv-button) in real usage; its
    // auto-positioning logic needs one too.
    component.appendChild(window.document.createElement('span'));
  });

  afterEach(() => {
    page.clear();
  });

  function messageElement() {
    return component.shadowRoot.querySelector('.text');
  }

  async function setContent(message) {
    component.message = message;
    await component.updateComplete;
  }

  testSanitizesRenderedContent({ setContent, contentElement: messageElement });

  test('should not crash when no message is set', async () => {
    await component.updateComplete;

    expect(messageElement().innerHTML).toBe('');
  });
});
