export type Side = 'top' | 'right' | 'bottom' | 'left';

export interface Placement {
	side: Side;
	/** In the middle of the anchor if not given. `start` is at its left end, or its top. */
	align?: 'center' | 'start';
	/** Pixels between the two */
	gutter: number;
}

type Rect = Pick<DOMRect, 'top' | 'right' | 'bottom' | 'left' | 'width' | 'height'>;
type Dimensions = {width: number, height: number};

const opposite: Record<Side, Side> = {top: 'bottom', bottom: 'top', left: 'right', right: 'left'};

/** Room kept to the edge of the screen */
const MARGIN = 10;

/**
 * Where something floating goes beside its anchor: on the wanted side, on the other one if there is more room, and never outside the screen. `room` is
 * how high or wide it can be there.
 */
export function place(anchor: Rect, floating: Dimensions, wanted: Placement, screen: Dimensions): {top: number, left: number, room: number} {
	const {gutter, align = 'center'} = wanted;

	const isVertical = wanted.side === 'top' || wanted.side === 'bottom';
	const needed = isVertical ? floating.height : floating.width;

	const free = {top: anchor.top, left: anchor.left, right: screen.width - anchor.right, bottom: screen.height - anchor.bottom};
	const roomAt = (side: Side) => Math.max(0, free[side] - gutter - MARGIN);

	const other = opposite[wanted.side];
	const side = roomAt(wanted.side) >= Math.min(needed, roomAt(other)) ? wanted.side : other;

	const room = roomAt(side);
	const height = isVertical ? Math.min(floating.height, room) : floating.height;

	const beside = (start: number, size: number, floatingSize: number) => align === 'start' ? start : start + (size - floatingSize) / 2;
	const clamp = (value: number, size: number, screenSize: number) => Math.max(MARGIN, Math.min(value, screenSize - size - MARGIN));

	if (isVertical) {
		return {
			top: side === 'top' ? anchor.top - gutter - height : anchor.bottom + gutter,
			left: clamp(beside(anchor.left, anchor.width, floating.width), floating.width, screen.width),
			room,
		};
	}

	return {
		top: clamp(beside(anchor.top, anchor.height, floating.height), floating.height, screen.height),
		left: side === 'left' ? anchor.left - gutter - floating.width : anchor.right + gutter,
		room,
	};
}
