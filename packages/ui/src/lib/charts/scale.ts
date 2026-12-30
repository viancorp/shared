/** The step between two lines of the grid: 1, 2, 2.5 or 5, times ten as often as it takes. */
function getStep(max: number, lines: number, isWhole: boolean): number {
	const rough = max / lines;
	const size = 10 ** Math.floor(Math.log10(rough));
	const step = [1, 2, 2.5, 5, 10].map(factor => factor * size).find(step => step >= rough && (!isWhole || Number.isInteger(step)));

	return step ?? 1;
}

/** Where the lines of the grid go: the 0 and at most `lines` above it. The highest value may be above the last one, so that it has the whole height. */
export function getTicks(values: readonly number[], lines = 4): number[] {
	const max = Math.max(0, ...values);
	if (!max) return [0];

	const step = getStep(max, lines, values.every(Number.isInteger));
	const count = Math.floor(max / step + 1e-9);

	// 3 * .1 is not .3
	return Array.from({length: count + 1}, (_, index) => Number((index * step).toPrecision(12)));
}

export interface Band {
	left: number;
	width: number;
}

const MAX_COLUMN = 56;

/** Shares the width out in whole pixels: blurred edges would make columns that are alike look different. The columns are all of one width. */
export function getBands(count: number, width: number): {bands: Band[], columnWidth: number} {
	const step = width / count;
	const edges = Array.from({length: count + 1}, (_, index) => Math.round(index * step));
	const bands = edges.slice(1).map((right, index) => ({left: edges[index], width: right - edges[index]}));

	return {bands, columnWidth: Math.max(1, Math.min(MAX_COLUMN, Math.floor(step * .8)))};
}

/** Which of the texts below the axis have room, from the left on. */
export function getVisibleTicks(ticks: readonly {center: number, width: number}[], gap = 8): boolean[] {
	let end = -Infinity;

	return ticks.map(({center, width}) => {
		if (center - width / 2 < end + gap) return false;

		end = center + width / 2;
		return true;
	});
}

/** Where a box goes beside a column: to its right, else to its left, and never outside the chart. */
export function getBoxLeft(band: Band, box: number, width: number, gap = 8): number {
	const right = band.left + band.width + gap;
	if (right + box <= width) return right;

	return Math.max(0, Math.min(band.left - gap - box, width - box));
}

/** A column with its upper corners rounded. */
export function getColumnPath(left: number, top: number, width: number, height: number, radius: number): string {
	const r = Math.min(radius, width / 2, height);

	return `M${left} ${top + height}v${r - height}q0 ${-r} ${r} ${-r}h${width - 2 * r}q${r} 0 ${r} ${r}v${height - r}z`;
}
