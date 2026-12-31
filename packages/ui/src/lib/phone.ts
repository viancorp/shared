import {MediaQuery} from 'svelte/reactivity';

/** Whether this is a phone: a touch screen this narrow. theme.css has the sizes for it. */
export const onPhone = new MediaQuery('(pointer: coarse) and (max-width: 600px)');
