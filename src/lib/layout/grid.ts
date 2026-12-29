import GridCol from './GridCol.svelte';
import GridRoot from './GridRoot.svelte';

// The type is written out: svelte-package leaves out the declarations of what it can't name.
export const Grid: typeof GridRoot & {Col: typeof GridCol} = /* @__PURE__ */ Object.assign(GridRoot, {Col: GridCol});
