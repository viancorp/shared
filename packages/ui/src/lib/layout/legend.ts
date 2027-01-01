import LegendItem from './LegendItem.svelte';
import LegendRoot from './LegendRoot.svelte';

// The type is written out: svelte-package leaves out the declarations of what it can't name.
export const Legend: typeof LegendRoot & {Item: typeof LegendItem} = /* @__PURE__ */ Object.assign(LegendRoot, {Item: LegendItem});
