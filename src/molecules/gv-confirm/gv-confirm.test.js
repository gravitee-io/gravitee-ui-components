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
import { describe } from '@jest/globals';
import { testAllowedMarkup } from '../../../testing/lib/allowed-markup-tests';
import './gv-confirm';

describe('<gv-confirm>', () => {
  testAllowedMarkup({
    tagName: 'gv-confirm',
    // the popover positions itself against the element that opens it
    setup: (component) => component.appendChild(document.createElement('button')),
    render: async (component, message) => {
      component.message = message;
      await component.updateComplete;
      return component.shadowRoot.querySelector('.text');
    },
  });
});
