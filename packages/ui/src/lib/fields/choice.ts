interface ChoiceWithLabel<Value> {
	/** What `value` and `onchange` have */
	value: Value;
	/** The value itself if not given */
	label?: string;
	/** It can be seen, but not chosen */
	disabled?: boolean;
}

/** One of the things to choose from. A value alone is its own label. */
export type Choice<Value extends string | number = string> = Value | ChoiceWithLabel<Value>;

/** All in the same shape, with their labels. */
export function withLabels<Value extends string | number>(items: readonly Choice<Value>[]) {
	return items
		.map((item): ChoiceWithLabel<Value> => typeof item === 'object' ? item : {value: item})
		.map(item => ({...item, label: item.label ?? String(item.value)}));
}
