import TimelineItem from './TimelineItem.svelte';
import TimelineRoot from './TimelineRoot.svelte';

// The type is written out: svelte-package leaves out the declarations of what it can't name.
export const Timeline: typeof TimelineRoot & {Item: typeof TimelineItem} = /* @__PURE__ */ Object.assign(TimelineRoot, {Item: TimelineItem});
