export const DIFFICULTIES = ['easy', 'moderate', 'hard'];
export const TIME_FILTERS = { short: (minutes) => minutes <= 180, medium: (minutes) => minutes > 180 && minutes <= 360, long: (minutes) => minutes > 360 };
export const GAIN_FILTERS = { low: (gain) => gain < 500, medium: (gain) => gain >= 500 && gain < 1000, high: (gain) => gain >= 1000 };

// A duration of 0 min means "not recorded"; an elevation gain of 0 m is a real value.
const measured = (value, min) => {
	const number = Number(value);
	return value !== null && value !== undefined && value !== '' && Number.isFinite(number) && number >= min ? number : null;
};

function matchesRange(tests, key, value, min) {
	if (!key) return true;
	const test = tests[key];
	const number = measured(value, min);
	// A trail without the value in the data never matches a range filter.
	return Boolean(test) && number !== null && test(number);
}

export function matchesTrailFilters(trail, { difficulty, time, gain } = {}) {
	return (!difficulty || trail.difficulty === difficulty) && matchesRange(TIME_FILTERS, time, trail.time_min, 1) && matchesRange(GAIN_FILTERS, gain, trail.elevation_gain_m, 0);
}

const CHIPS = [
	...DIFFICULTIES.map((value) => ['difficulty', value]),
	...Object.keys(TIME_FILTERS).map((value) => ['time', value]),
	...Object.keys(GAIN_FILTERS).map((value) => ['gain', value]),
];

export function trailFilterChips(trails) {
	return CHIPS.map(([param, value]) => ({ key: `${param}:${value}`, param, value, count: trails.filter((trail) => matchesTrailFilters(trail, { [param]: value })).length })).filter((chip) => chip.count > 0);
}

export function chipFilters(key) {
	if (!key) return {};
	const [param, value] = key.split(':');
	return { [param]: value };
}

const labels = {
	pl: {
		group: 'Filtruj trasy',
		all: 'Wszystkie',
		difficulty: { easy: 'Łatwe', moderate: 'Średnie', hard: 'Trudne' },
		time: { short: 'Do 3 h', medium: '3–6 h', long: 'Ponad 6 h' },
		gain: { low: '↑ do 500 m', medium: '↑ 500–1000 m', high: '↑ ponad 1000 m' },
		anyTime: 'Dowolny czas',
		anyGain: 'Dowolne przewyższenie',
		missingNote: 'Trasy bez czasu lub przewyższenia w danych nie są pokazywane przy tych filtrach.',
	},
	en: {
		group: 'Filter trails',
		all: 'All',
		difficulty: { easy: 'Easy', moderate: 'Moderate', hard: 'Hard' },
		time: { short: 'Up to 3 h', medium: '3–6 h', long: 'Over 6 h' },
		gain: { low: '↑ up to 500 m', medium: '↑ 500–1000 m', high: '↑ over 1000 m' },
		anyTime: 'Any duration',
		anyGain: 'Any elevation gain',
		missingNote: 'Trails without a duration or elevation gain in our data are hidden by these filters.',
	},
	ua: {
		group: 'Фільтрувати маршрути',
		all: 'Усі',
		difficulty: { easy: 'Легкі', moderate: 'Середні', hard: 'Складні' },
		time: { short: 'До 3 год', medium: '3–6 год', long: 'Понад 6 год' },
		gain: { low: '↑ до 500 м', medium: '↑ 500–1000 м', high: '↑ понад 1000 м' },
		anyTime: 'Будь-яка тривалість',
		anyGain: 'Будь-який набір висоти',
		missingNote: 'Маршрути без тривалості або набору висоти в даних не показуються з цими фільтрами.',
	},
	zh: {
		group: '筛选路线',
		all: '全部',
		difficulty: { easy: '简单', moderate: '中等', hard: '困难' },
		time: { short: '3 小时以内', medium: '3–6 小时', long: '6 小时以上' },
		gain: { low: '↑ 500 米以内', medium: '↑ 500–1000 米', high: '↑ 1000 米以上' },
		anyTime: '任意时长',
		anyGain: '任意爬升',
		missingNote: '数据中缺少时长或爬升的路线不会在这些筛选中显示。',
	},
};

export const trailFilterLabels = (lang) => labels[lang] || labels.pl;
