import {render, screen, within} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {expect, it} from 'vitest';
import Footer from './Footer';

const labels = {
  pl: {footer: 'Stopka', links: 'Linki w stopce', peaks: 'Szczyty'},
  en: {footer: 'Footer', links: 'Footer links', peaks: 'Peaks'},
  ua: {footer: 'Нижній колонтитул сайту', links: 'Посилання в нижньому колонтитулі', peaks: 'Вершини'},
  zh: {footer: '页脚', links: '页脚链接', peaks: '山峰'},
};
const show = lang => render(<MemoryRouter><Footer {...(lang ? {lang} : {})}/></MemoryRouter>);

it.each(Object.entries(labels))('names footer landmark and its navigation in %s', (lang, t) => {
  show(lang);
  const footer = screen.getByRole('contentinfo', {name: t.footer});
  const nav = within(footer).getByRole('navigation', {name: t.links});
  expect(within(nav).getByRole('link', {name: t.peaks})).toHaveAttribute('href', '/peaks');
  expect(within(nav).getAllByRole('link')).toHaveLength(3);
});

it.each([undefined, 'de'])('falls back to Polish labels for lang=%s', lang => {
  show(lang);
  const footer = screen.getByRole('contentinfo', {name: 'Stopka'});
  expect(within(footer).getByRole('navigation', {name: 'Linki w stopce'})).toBeInTheDocument();
});

it('no longer exposes hardcoded English names outside en', () => {
  show('zh');
  expect(screen.queryByRole('contentinfo', {name: 'Footer'})).not.toBeInTheDocument();
  expect(screen.queryByRole('navigation', {name: 'Footer links'})).not.toBeInTheDocument();
});
