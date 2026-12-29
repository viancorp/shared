import {describe, expect, it} from 'vitest';
import {matchesHotkey} from '../../src/lib/keys/hotkeys.js';

function press(key: string, modifiers: Partial<KeyboardEvent> = {}, code = '') {
	return {key, code, altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, ...modifiers} as KeyboardEvent;
}

describe('matchesHotkey', () => {
	it('matches single keys, whatever the case', () => {
		expect(matchesHotkey('F2', press('F2'))).toBe(true);
		expect(matchesHotkey('ArrowLeft', press('ArrowLeft'))).toBe(true);
		expect(matchesHotkey('F2', press('F4'))).toBe(false);
	});

	it('wants exactly the modifiers that are named', () => {
		expect(matchesHotkey('F2', press('F2', {ctrlKey: true}))).toBe(false);
		expect(matchesHotkey('ctrl + k', press('k', {ctrlKey: true}))).toBe(true);
		expect(matchesHotkey('ctrl+k', press('k'))).toBe(false);
		expect(matchesHotkey('ctrl+shift+k', press('K', {ctrlKey: true, shiftKey: true}))).toBe(true);
	});

	it('takes ctrl or cmd for mod', () => {
		expect(matchesHotkey('mod+Enter', press('Enter', {ctrlKey: true}))).toBe(true);
		expect(matchesHotkey('mod+Enter', press('Enter', {metaKey: true}))).toBe(true);
		expect(matchesHotkey('mod+Enter', press('Enter'))).toBe(false);
	});

	it('goes by the place of a letter key too, for keyboards in another alphabet', () => {
		expect(matchesHotkey('ctrl+k', press('л', {ctrlKey: true}, 'KeyK'))).toBe(true);
	});
});
