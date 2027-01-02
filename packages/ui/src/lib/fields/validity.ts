import {getTopModal} from '../modals/modals.js';

/**
 * Whether the fields of the window on top, or of the page, took what is in them. If not, the cursor goes to the first one that did not, and the
 * browser says why if the field does not. A button that saves asks this first: next to a refused number `value` is still the one from before.
 */
export function fieldsAreValid(): boolean {
	const window = document.getElementById(getTopModal()?.id ?? '') ?? document.body;
	const refused = window.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(['input', 'select', 'textarea'].map(name => `${name}:invalid`).join());

	const hasMessage = refused?.matches('[aria-invalid=true][aria-describedby]');

	refused?.focus();
	if (!hasMessage) refused?.reportValidity();

	return !refused;
}
