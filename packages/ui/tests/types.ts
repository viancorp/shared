/* What TypeScript must accept and refuse. `pnpm check` reads this file, nothing runs it. */
import type {Component} from 'svelte';
import {
	type ActionIconProps, type ButtonProps, type DatePickerProps, modals, type NativeSelectProps, notifications, type NumberInputProps, onScan, pickPeriod, type ScrollableProps,
	setTexts, type Texts, type WindowProps, type DropdownProps, type MenuProps, type MonthGridProps,
} from '../src/lib/index.js';

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;

function expectType<Expected>() {
	return <Actual>(_value: Actual, _same: Equal<Actual, Expected>): void => undefined;
}

declare const Bare: Component<Record<string, never>>;
declare const Level: Component<WindowProps<string> & {level: number}>;
declare const Optional: Component<Partial<WindowProps<Date | null>> & {name?: string}>;
declare const Plain: Component<{name: string}>;

expectType<Promise<string | undefined>>()(modals.open(Level, {level: 1}).onClose, true);
expectType<Promise<Date | null | undefined>>()(modals.full(Optional).onClose, true);
modals.open(Plain, {name: 'a'}, {size: 'sm', title: 'A'});
modals.open(Plain, {name: 'a'}, {title: 'A', withCloseButton: 'above'});
modals.open(Bare);

// @ts-expect-error a prop is missing
modals.open(Level);
// @ts-expect-error a prop is of the wrong type
modals.open(Level, {level: '1'});
// @ts-expect-error `close` comes from the library
modals.open(Level, {level: 1, close: () => undefined});
// @ts-expect-error there is no such prop
modals.open(Plain, {name: 'a', nme: 'b'});
// @ts-expect-error `full` has its size
modals.full(Plain, {name: 'a'}, {size: 'sm'});

expectType<Promise<string | undefined>>()(modals.prompt('a', {label: 'b'}), true);
expectType<Promise<number | undefined>>()(modals.prompt('a', {isNumber: true}), true);
expectType<Promise<number | null | undefined>>()(modals.prompt('a', {isNumber: true, nullable: true}), true);
// @ts-expect-error only for a number
modals.prompt('a', {min: 1});
expectType<Promise<'S' | 'M' | undefined>>()(modals.select('a', ['S', 'M']), true);
expectType<Promise<1 | 2 | undefined>>()(modals.select('a', [{value: 1, label: 'One'}, {value: 2}]), true);
expectType<Promise<boolean>>()(modals.confirm('a', {danger: true}), true);
expectType<Promise<[Date, Date] | undefined>>()(pickPeriod(), true);

onScan(code => code.trim());
onScan(code => code.trim(), {onrefused: (code, {id, kind}) => kind === 'message' && modals.close(id, code.trim())});
// @ts-expect-error there is no such kind
onScan(() => undefined, {onrefused: (_code, {kind}) => kind === 'alert'});

const {success, error} = notifications.loading();
void Promise.resolve().then(() => success('a', {duration: 1000})).catch(error);

setTexts({yes: 'Si'} satisfies Partial<Texts>);

// @ts-expect-error there is no such word
setTexts({yess: 'Si'});

({color: 'red', loading: true}) satisfies ButtonProps;

// @ts-expect-error it may be null
({onchange: (next: number) => next.toFixed()}) satisfies NumberInputProps<true>;
// @ts-expect-error it may be null
({onchange: (next: Date) => next.getTime()}) satisfies DatePickerProps<true>;
// @ts-expect-error 'gone' is none of them
({items: ['gone', 'busy']}) satisfies NativeSelectProps<'free' | 'busy'>;
// @ts-expect-error it needs a label
({size: 'sm'}) satisfies ActionIconProps;

({fills: true, toEdge: true}) satisfies ScrollableProps;
({height: 'auto', atLeast: 200}) satisfies ScrollableProps;
// @ts-expect-error a height, or `fills`
({toEdge: true}) satisfies ScrollableProps;
// @ts-expect-error not both
({fills: true, height: 200}) satisfies ScrollableProps;
// @ts-expect-error a list with a height does not give way
({height: 300, atLeast: 200}) satisfies ScrollableProps;

declare const button: MenuProps['control'];
declare const element: HTMLElement | undefined;

({control: button!}) satisfies MenuProps;
({at: element, title: 'Add', onclose: () => undefined}) satisfies MenuProps;
({at: null, title: 'Filters', onclose: () => undefined, role: 'dialog'}) satisfies DropdownProps;
// @ts-expect-error without its button it needs a title
({at: element, onclose: () => undefined}) satisfies MenuProps;
// @ts-expect-error either a button or an element
({control: button!, at: element, title: 'Add', onclose: () => undefined}) satisfies MenuProps;

({month: new Date(), checkMove: key => key !== 'a' && ['Closed']}) satisfies MonthGridProps;
({month: new Date(), onmove: async (key, to, from) => key.length > to.getDay() - from.getDay()}) satisfies MonthGridProps;
