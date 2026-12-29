export type Side = 'top' | 'right' | 'bottom' | 'left';

type Rect = Pick<DOMRect, 'top' | 'right' | 'bottom' | 'left' | 'width' | 'height'>;
type Dimensions = {width: number, height: number};

const opposite: Record<Side, Side> = {top: 'bottom', bottom: 'top', left: 'right', right: 'left'};

/** Room kept to the edge of the screen */
const MARGIN = 10;

function room(side: Side, anchor: Rect, screen: Dimensions): number {
	return {top: anchor.top, left: anchor.left, right: screen.width - anchor.right, bottom: screen.height - anchor.bottom}[side];
}

/**
 * Where something floating goes beside its anchor: on the wanted side, on the other one if there is more room, and never outside the screen.
 */
export function place(anchor: Rect, floating: Dimensions, wanted: Side, gutter: number, screen: Dimensions): {top: number, left: number} {
	const needed = (wanted === 'top' || wanted === 'bottom' ? floating.height : floating.width) + gutter;
	const fits = room(wanted, anchor, screen) >= needed || room(wanted, anchor, screen) >= room(opposite[wanted], anchor, screen);
	const side = fits ? wanted : opposite[wanted];

	const middleTop = anchor.top + (anchor.height - floating.height) / 2;
	const middleLeft = anchor.left + (anchor.width - floating.width) / 2;

	const top = {top: anchor.top - gutter - floating.height, bottom: anchor.bottom + gutter, left: middleTop, right: middleTop}[side];
	const left = {left: anchor.left - gutter - floating.width, right: anchor.right + gutter, top: middleLeft, bottom: middleLeft}[side];

	const clamp = (value: number, size: number, screenSize: number) => Math.max(MARGIN, Math.min(value, screenSize - size - MARGIN));

	return {
		top: side === 'top' || side === 'bottom' ? top : clamp(top, floating.height, screen.height),
		left: side === 'left' || side === 'right' ? left : clamp(left, floating.width, screen.width),
	};
}
