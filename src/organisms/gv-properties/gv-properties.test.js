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
import { Page, querySelector } from '../../../testing/lib/test-utils';
import './gv-properties';
import { ERROR_TYPES } from '../../lib/properties';
import { addTranslations, setLanguage } from '../../lib/i18n';
import en from '../../../assets/i18n/en.json';
import apimPropertyProvider from '../../../testing/resources/apim-property-providers.json';
import apimDefinition from '../../../testing/resources/apim-definition.json';

describe('P R O P E R T I E S', () => {
  let page;
  let component;

  beforeEach(() => {
    // Loaded here because in the app it only happens through `loadDefaultTranslations()`'s
    // runtime `fetch`, which never runs in this test environment; without it `i18n()` falls
    // back to the literal string "unknown" and the interpolation below is never exercised.
    addTranslations('en', en);
    setLanguage('en');
    page = new Page();
    component = page.create('gv-properties', {
      properties: apimDefinition.properties,
      providers: apimPropertyProvider.data,
    });
  });

  afterEach(() => {
    page.clear();
  });

  test('should create element', () => {
    expect(window.customElements.get('gv-properties')).toBeDefined();
    expect(component).toEqual(querySelector('gv-properties'));
  });

  test('should add property', () => {
    expect(component.properties.length).toEqual(3);
    const property = { name: 'Foo', value: 'Bar' };

    component._addProperty(property);

    expect(component.properties.length).toEqual(4);
  });

  test('should remove property', () => {
    expect(component.properties.length).toEqual(3);

    component._removeProperty(component.properties[2]);

    expect(component.properties.length).toEqual(2);
  });

  test('should sanitize a duplicated property key coming from untrusted input', async () => {
    component.expert = true;
    component._errors = [
      { type: ERROR_TYPES.DUPLICATED_NAME, key: '<style>*{display:none}</style><img src="x" onerror="track()">', pos: { line: 1 } },
    ];
    await component.updateComplete;

    const errorMessage = component.shadowRoot.querySelector('.error-list span');
    expect(errorMessage.querySelector('style')).toBeNull();
    expect(errorMessage.querySelector('img').hasAttribute('onerror')).toBe(false);
  });
});
