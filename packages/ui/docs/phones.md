# Phones

A phone is a touch screen no wider than 600 pixels. There the sizes at the end of [theme.css](../src/lib/theme.css) hold, and controls are made for a thumb: 44 pixels answer to it, also where less is to be seen. An app that wants
other sizes sets them again under the same condition.

To see it on a PC, let the browser imitate a phone: a narrow window with a mouse is none.

| Part | What it is for |
| --- | --- |
| [Press](Press.md) | Once, in the root layout. What is touched lights up at once |
| [BottomMenu](BottomMenu.md) | The main pages, for the `footer` of [AppFrame](AppFrame.md) |
| [ListCard](ListCard.md) | A card that opens something |
| [SkeletonCards](SkeletonCards.md) | In place of them while they load |
| [DateSwitch](DateSwitch.md) | The day or the month of a page |
| [ActionBar](ActionBar.md) | What there is to save or to do, above the menu |
| [`onPhone`](functions.md#onphone) | Whether this is one |

[Windows](Modals.md) need nothing from the app. One that is not the whole screen lies at the bottom, above the keyboard, whatever its `size` and `centered` say, and a finger pulls it down to close it.

---

[All components](../README.md#components)
