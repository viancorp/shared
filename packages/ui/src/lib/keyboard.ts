import {createSubscriber} from 'svelte/reactivity';

const viewport = typeof window === 'undefined' ? null : window.visualViewport;

const subscribe = createSubscriber(update => {
	viewport?.addEventListener('resize', update);
	viewport?.addEventListener('scroll', update);

	return () => {
		viewport?.removeEventListener('resize', update);
		viewport?.removeEventListener('scroll', update);
	};
});

/** Pixels at the top and at the bottom of the page that can't be seen while a phone shows its keyboard, which lies over the page. */
export function getHiddenByKeyboard(): {top: number, bottom: number} {
	subscribe();

	// Zoomed in it is the user who chose what is in view.
	if (!viewport || viewport.scale > 1.01) return {top: 0, bottom: 0};

	const {offsetTop, height} = viewport;

	return {top: Math.max(0, offsetTop), bottom: Math.max(0, innerHeight - offsetTop - height)};
}
