export const localeFor = (lang) => ({ pl: 'pl-PL', en: 'en-GB', ua: 'uk-UA', zh: 'zh-CN' })[lang] || 'pl-PL';
const COUNT_FORMS = {
  pl: { peaks: { one: 'szczyt', few: 'szczyty', other: 'szczytów' }, ranges: { one: 'pasmo', few: 'pasma', other: 'pasm' }, trails: { one: 'trasa', few: 'trasy', other: 'tras' }, countries: { one: 'kraj', few: 'kraje', other: 'krajów' } },
  en: { peaks: { one: 'peak', other: 'peaks' }, ranges: { one: 'range', other: 'ranges' }, trails: { one: 'trail', other: 'trails' }, countries: { one: 'country', other: 'countries' } },
  ua: { peaks: { one: 'вершина', few: 'вершини', other: 'вершин' }, ranges: { one: 'хребет', few: 'хребти', other: 'хребтів' }, trails: { one: 'маршрут', few: 'маршрути', other: 'маршрутів' }, countries: { one: 'країна', few: 'країни', other: 'країн' } },
  zh: { peaks: { other: '座山峰' }, ranges: { other: '条山脉' }, trails: { other: '条路线' }, countries: { other: '个国家' } },
};
export function countNoun(count, noun, lang = 'pl') {
  const dict = (COUNT_FORMS[lang] || COUNT_FORMS.pl)[noun];
  const category = new Intl.PluralRules(localeFor(lang)).select(count);
  return dict[category] || dict.other;
}
export function countLabel(count, noun, lang = 'pl') {
  return `${count.toLocaleString(localeFor(lang))} ${countNoun(count, noun, lang)}`;
}
export function formatDuration(minutes, lang = 'pl') {
  const total = Number(minutes);
  if (minutes == null || !Number.isFinite(total) || total <= 0) return '—';
  const hours = Math.floor(total / 60), mins = Math.round(total % 60);
  const hourUnit = lang === 'zh' ? '小时' : lang === 'ua' ? 'год' : 'h';
  const minuteUnit = lang === 'zh' ? '分钟' : lang === 'ua' ? 'хв' : 'min';
  return [hours && `${hours} ${hourUnit}`, mins && `${mins} ${minuteUnit}`].filter(Boolean).join(' ');
}
