/** One of the things to choose from */
export interface Choice<Value extends string | number = string> {
	value: Value;
	label: string;
	disabled?: boolean;
}
