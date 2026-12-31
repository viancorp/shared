const VARIABLE = '--ui-action-bar';

/** Of the last ActionBar, while the page still needs its room */
let forget: (() => void) | undefined;

/**
 * Says to the page how high its ActionBar is: it can be scrolled so much further, and what stands at the bottom goes above it. The function takes that
 * back. At the end of the page the contents would jump then, so there it waits until the page was scrolled up again.
 */
export function makeRoom(height: number): () => void {
	const page = document.documentElement;

	forget?.();
	page.style.setProperty(VARIABLE, `${height}px`);

	return () => {
		function take() {
			if (page.scrollTop > Math.max(0, page.scrollHeight - height - page.clientHeight)) return;

			forget?.();
			page.style.removeProperty(VARIABLE);
		}

		forget = () => {
			document.removeEventListener('scroll', take);
			forget = undefined;
		};

		document.addEventListener('scroll', take);
		take();
	};
}
