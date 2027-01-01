# Press

Makes everything that is touched answer at once, on a phone.

## Example

```svelte
<script lang="ts">
	import {Press} from '@viancorp/ui';
</script>

<!-- src/routes/+layout.svelte, beside Modals -->
<Press/>
```

## Parameters

<!-- props: PressProps -->

It takes no parameters.

<!-- end -->

## Notes

- Once, in the root layout. It is for every `<button>`, also the app's own.
- What is touched lights up and shrinks a little, and lets go when the finger moves on.
- On a screen that is not a phone the components answer by themselves. See [Phones](phones.md).

---

[All components](../README.md#components)
