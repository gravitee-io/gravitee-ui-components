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
import { afterEach, beforeEach, describe } from '@jest/globals';
import { Page } from '../../../testing/lib/test-utils';
import { testSanitizesRenderedContent } from '../../../testing/lib/sanitize-test-helpers';
import './gv-option';

describe('<gv-option>', () => {
  let page;
  let component;

  beforeEach(() => {
    page = new Page();
    component = page.create('gv-option');
  });

  afterEach(() => {
    page.clear();
  });

  async function setContent(description) {
    component.options = [{ id: 'a', title: 'Option A', description }];
    // The `options` setter resolves it through `Promise.all` before setting `_options`.
    await Promise.resolve();
    await component.updateComplete;
  }

  function contentElement() {
    return component.shadowRoot.querySelector('.description-content');
  }

  testSanitizesRenderedContent({ setContent, contentElement });
});
