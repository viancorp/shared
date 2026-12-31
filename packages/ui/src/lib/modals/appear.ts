import {cubicOut} from 'svelte/easing';
import type {TransitionConfig} from 'svelte/transition';

interface SheetOptions {
	/** Fades only */
	isStill: boolean;
	/** Pixels that a finger has pulled it down already */
	pulled: number;
}

/** Of a window on a phone: comes from below, and goes there from where it is. */
export function sheet({isStill, pulled}: SheetOptions): TransitionConfig {
	return {
		duration: 200,
		easing: cubicOut,
		css: (t, u) => isStill ? `opacity: ${t}` : `transform: translateY(calc(${t * pulled}px + ${u * 100}%))`,
	};
}

/** What is behind such a window gets darker, from how dark a finger has left it. The window itself does not fade with it. */
export function dim(from: number): TransitionConfig {
	return {duration: 200, css: t => `--dim: ${t * from}`};
}
