import MenuItem from './MenuItem.svelte';
import MenuRoot from './MenuRoot.svelte';

// The type is written out: svelte-package leaves out the declarations of what it can't name.
export const Menu: typeof MenuRoot & {Item: typeof MenuItem} = /* @__PURE__ */ Object.assign(MenuRoot, {Item: MenuItem});
