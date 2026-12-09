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
import { testSanitizesItemDescription } from '../../../testing/lib/sanitize-test-helpers';
import './gv-promote';

describe('<gv-promote>', () => {
  testSanitizesItemDescription({
    tagName: 'gv-promote',
    descriptionSelector: '.description',
    itemName: 'some-api',
    truncationLimit: 20,
    // `_invisible` defaults to true until the async `item` resolution flow flips it; setting
    // `_item` directly bypasses that flow, so the test sets it explicitly.
    extraSetup: (component) => {
      component._invisible = false;
    },
  });
});
