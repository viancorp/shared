import {afterEach, beforeEach, expect, it, vi} from 'vitest';
import {warnAboutSecondCopy} from '../../src/lib/single-copy.js';

const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

beforeEach(() => vi.stubGlobal('window', {}));

afterEach(() => {
	vi.unstubAllGlobals();
	warn.mockClear();
});

it('says so if another copy was in the page first', () => {
	vi.stubGlobal('window', {__viancorp_ui__: 'http://localhost/node_modules/other/single-copy.js'});
	warnAboutSecondCopy();

	expect(warn).toHaveBeenCalledOnce();
});

it('is quiet about itself, also when the dev server loads it again', () => {
	warnAboutSecondCopy();
	warnAboutSecondCopy();

	expect(warn).not.toHaveBeenCalled();
});
