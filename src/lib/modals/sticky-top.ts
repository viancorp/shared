import {getContext, setContext} from 'svelte';

type SetHeight = (pixels: number) => void;

const STICKY_TOP = Symbol();

/** For the window: gets the height of the `WindowTop` in it, 0 while that scrolls away. */
export function setStickyTop(setHeight: SetHeight): void {
	setContext(STICKY_TOP, setHeight);
}

export function getStickyTop(): SetHeight {
	const setHeight = getContext<SetHeight | undefined>(STICKY_TOP);
	if (!setHeight) throw new Error('WindowTop only works in a window');

	return setHeight;
}
