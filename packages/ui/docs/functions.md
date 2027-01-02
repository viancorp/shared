# Functions

See also: [modals](Modals.md#modals-1), [notifications](Notifications.md#notifications-1), [nextPeriod](Calendar.md#nextperiod), [pickPeriod](Calendar.md#pickperiod), [RowOrder](RowPlace.md#roworder).

## setTexts

Sets the texts of the components. Default: English. Call it once, in the root layout.

```ts
setTexts({yes: 'Si', no: 'No', cancel: 'Annulla'});
```

All texts: [texts.svelte.ts](../src/lib/texts.svelte.ts). Date and number formats follow `<html lang="...">`.

## fieldsAreValid

Checks all fields of the top window or the page. Focuses the first invalid one. If it has no error text, the browser shows its message.

```ts
function save() {
	if (!fieldsAreValid()) return;
	// ...
}
```

## hotkeys

Keyboard shortcuts while the component is mounted. Call it during component initialisation. Active only in the top window, or on the page if no window is open.

```ts
hotkeys([
	['F2', search, {inFields: true}],
	['ArrowLeft', previousDay],
	['mod+Enter', save],  // Ctrl, or Cmd on a Mac
]);
```

### HotkeyOptions

<!-- type: HotkeyOptions -->

| Property | Type | Description |
| --- | --- | --- |
| `inFields` | `boolean` | Also active while a field is focused. |

<!-- end -->

## onScan

Receives codes from a barcode scanner. Call it during component initialisation.

```ts
onScan(code => openAlbum(code));
```

Codes are ignored while a window is open. In a focused field of the page they are typed into it. To accept codes in a window, set `isCode` on [EditableText](EditableText.md), [RowText](RowText.md) or `modals.prompt`, or
`data-code` on any other field.

### ScanOptions

<!-- type: ScanOptions -->

| Property | Type | Description |
| --- | --- | --- |
| `onrefused` | `(code: string, topWindow: OpenModal) => void` | Called with each ignored code and the top window. |

<!-- end -->

## inView

Attachment that reports whether an element is visible.

```svelte
<tr {@attach inView(visible => isVisible = visible)}>...</tr>
```

## onPhone

`onPhone.current`: whether the device is a [phone](phones.md).

```svelte
{#if onPhone.current}One column{:else}Two columns{/if}
```

## reset

Closes all windows and notifications and resets the texts. For tests.

---

[All components](../README.md#components)
