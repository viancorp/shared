import CardRoot from './CardRoot.svelte';
import CardSection from './CardSection.svelte';
import CardTitle from './CardTitle.svelte';

// The type is written out: svelte-package leaves out the declarations of what it can't name.
export const Card: typeof CardRoot & {Section: typeof CardSection; Title: typeof CardTitle} = /* @__PURE__ */ Object.assign(CardRoot, {Section: CardSection, Title: CardTitle});
