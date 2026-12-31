import MonthGridRoot from './MonthGrid.svelte';
import MonthItem from './MonthItem.svelte';

// The type is written out: svelte-package leaves out the declarations of what it can't name.
export const MonthGrid: typeof MonthGridRoot & {Item: typeof MonthItem} = /* @__PURE__ */ Object.assign(MonthGridRoot, {Item: MonthItem});
