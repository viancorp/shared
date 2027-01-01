# Functions

Windows and questions are in [Modals](Modals.md#modals-1), messages in [Notifications](Notifications.md#notifications-1), `pickPeriod` and `nextPeriod` in [Calendar](Calendar.md#a-period), `RowOrder` in [RowPlace](RowPlace.md#roworder).

## setTexts

The words the components show or read aloud, in the language of the app. Call it once, in the root layout. What it leaves out stays English.

```ts
setTexts({yes: 'Si', no: 'No', cancel: 'Annulla'});
```

The type `Texts` lists them all, and so does [texts.svelte.ts](../src/lib/texts.svelte.ts). Names of days and months, and how decimals are written, follow the language of the page: `<html lang="it">`.

## fieldsAreValid

Whether all fields took what is in them, in the window on top or on the page. If not, the cursor goes to the first one that did not. A button that saves asks it first:

```ts
function save() {
	if (!fieldsAreValid()) return;
	// ...
}
```

## hotkeys

Keys that work while a component is there. It calls this while it starts. They work only for what is on top, page or window.

```ts
hotkeys([
	['F2', search, {inFields: true}],
	['ArrowLeft', previousDay],
	['mod+Enter', save],  // ctrl, or cmd on a Mac
]);
```

### HotkeyOptions

<!-- type: HotkeyOptions -->

| Name | Type | What it does |
| --- | --- | --- |
| `inFields` | `boolean` | Also while the cursor is in a field. For keys that write nothing, such as F2. |

<!-- end -->

## onScan

Codes from a hand scanner, a keyboard that types very fast and ends with Enter. A component calls it while it starts.

```ts
onScan(code => openAlbum(code));
```

With the cursor in a field of the page the code goes there. While a window is open a code is dropped: it leaves nothing behind in a field or a list, and presses no button. Unless a code is asked for: `isCode` in the options of
`modals.prompt`, on [EditableText](EditableText.md) and on [RowText](RowText.md), the attribute `data-code` on any other field.

### ScanOptions

<!-- type: ScanOptions -->

| Name | Type | What it does |
| --- | --- | --- |
| `onrefused` | `(code: string, topWindow: OpenModal) => void` | Hears of each code that was dropped, and of the window on top that is the reason. By then all is as before the scan. |

<!-- end -->

`topWindow` is an entry of `$modals`, with its `id` and its `kind`. So a code can still count behind a message, but not behind a question:

```ts
onScan(openAlbum, {
	onrefused: (code, topWindow) => {
		if (topWindow.kind !== 'message') return void notifications.error('Answer the question first');

		modals.close(topWindow.id);
		openAlbum(code);
	},
});
```

## inView

Says when an element comes into view and when it leaves, for rows that need live data only while someone looks at them.

```svelte
<tr {@attach inView(seen => isInView = seen)}>...</tr>
```

## onPhone

`onPhone.current` says whether this is a [phone](phones.md).

```svelte
{#if onPhone.current}One column{:else}Two columns{/if}
```

## reset

For the tests of an app: closes all windows and notifications, and brings the English words back.

---

[All components](../README.md#components)
