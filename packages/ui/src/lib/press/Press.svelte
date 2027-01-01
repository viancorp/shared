<!--
	On a phone, whatever is touched answers at once: it lights up and shrinks a little, until the finger lifts or moves on. For all components and the app's
	own buttons. Once, in the root layout. A screen that is not a phone has the answers of the components themselves.
-->
<script lang="ts">
	import {onPhone} from '../phone.js';
	import {createPress} from './press.js';

	const {press, move, release, cancel} = createPress(() => onPhone.current);
</script>

<svelte:window onblur={cancel}/>
<svelte:document
	onpointercancelcapture={cancel}
	onpointerdowncapture={press}
	onpointermovecapture={move}
	onpointerupcapture={release}
	onscrollcapture={cancel}
/>

<style>
	/* `scale` and not `transform`, which belongs to the component. Browsers without it show the light alone. The name twice, to win over a component. */
	:global([data-pressed][data-pressed]) {
		transition: box-shadow 140ms ease-out, scale 140ms cubic-bezier(.2, 0, 0, 1);
	}

	:global([data-pressed='in'][data-pressed='in']) {
		box-shadow: inset 0 0 0 999px var(--ui-press);
		scale: .975;
		transition: scale 140ms cubic-bezier(.2, 0, 0, 1);
	}

	@media (prefers-reduced-motion: reduce) {
		:global([data-pressed='in'][data-pressed='in']) {
			scale: none;
		}
	}

	/* A finger that rests on a control selects no text. */
	@media (pointer: coarse) and (max-width: 600px) {
		:global(:is(button, summary, label)) {
			-webkit-touch-callout: none;
			-webkit-user-select: none;
			user-select: none;
		}
	}
</style>
