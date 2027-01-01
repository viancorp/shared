import FactsItem from './FactsItem.svelte';
import FactsRoot from './FactsRoot.svelte';

// The type is written out: svelte-package leaves out the declarations of what it can't name.
export const Facts: typeof FactsRoot & {Item: typeof FactsItem} = /* @__PURE__ */ Object.assign(FactsRoot, {Item: FactsItem});
