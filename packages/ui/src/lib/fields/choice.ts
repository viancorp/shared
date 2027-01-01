interface ChoiceWithLabel<Value> {
	/** Value. */
	value: Value;
	/** Label. Default: the value. */
	label?: string;
	/** Disables the option. */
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
