import CardRoot from './CardRoot.svelte';
import CardSection from './CardSection.svelte';

// The type is written out: svelte-package leaves out the declarations of what it can't name.
export const Card: typeof CardRoot & {Section: typeof CardSection} = /* @__PURE__ */ Object.assign(CardRoot, {Section: CardSection});
