import ListItem from './ListItem.svelte';
import ListRoot from './ListRoot.svelte';

// The type is written out: svelte-package leaves out the declarations of what it can't name.
export const List: typeof ListRoot & {Item: typeof ListItem} = /* @__PURE__ */ Object.assign(ListRoot, {Item: ListItem});
