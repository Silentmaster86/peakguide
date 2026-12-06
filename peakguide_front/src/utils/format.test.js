import { expect, it } from 'vitest';
import { countLabel, countNoun, formatDuration } from './format';
it('uses Polish and Ukrainian plural rules, including one and few', () => {
  expect(countLabel(1, 'peaks', 'pl')).toBe('1 szczyt');
  expect(countLabel(2, 'ranges', 'pl')).toBe('2 pasma');
  expect(countLabel(12, 'peaks', 'pl')).toBe('12 szczytów');
  expect(countLabel(21, 'peaks', 'ua')).toBe('21 вершина');
});
it('formats shorter walks and Chinese time units without a zero-hour prefix', () => {
  expect(formatDuration(30, 'pl')).toBe('30 min');
  expect(formatDuration(90, 'zh')).toBe('1 小时 30 分钟');
  expect(formatDuration(null)).toBe('—');
});
it('declines hero statistic nouns for trails and countries', () => {
  expect(countNoun(86, 'peaks', 'pl')).toBe('szczytów');
  expect(countNoun(76, 'trails', 'pl')).toBe('tras');
  expect(countNoun(5, 'countries', 'pl')).toBe('krajów');
  expect(countNoun(3, 'countries', 'pl')).toBe('kraje');
  expect(countNoun(1, 'trails', 'en')).toBe('trail');
  expect(countNoun(5, 'countries', 'ua')).toBe('країн');
  expect(countNoun(22, 'trails', 'ua')).toBe('маршрути');
  expect(countNoun(5, 'countries', 'zh')).toBe('个国家');
});
