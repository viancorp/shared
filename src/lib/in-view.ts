import type {Attachment} from 'svelte/attachments';

/**
 * Says whether an element can be seen, at the start and each time that changes: `<tr {@attach inView(seen => isInView = seen)}>`. What has scrolled
 * out of its list can't.
 */
export function inView(onchange: (isInView: boolean) => void): Attachment<Element> {
	return element => {
		const observer = new IntersectionObserver(entries => onchange(entries[entries.length - 1].isIntersecting));
		observer.observe(element);

		return () => observer.disconnect();
	};
}
