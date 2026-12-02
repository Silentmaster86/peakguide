import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import HomeSearch from './HomeSearch';

const peaks = [
	{ slug: 'rysy', peak_name: 'Rysy', elevation_m: 2499, range_slug: 'tatry', range_name: 'Tatry' },
	{ slug: 'rychlebske', peak_name: 'Rychlebské hory' },
];

function Where() {
	const location = useLocation();
	return <p data-testid='where'>{location.pathname + location.search}</p>;
}

function setup(lang = 'pl') {
	render(
		<MemoryRouter>
			<HomeSearch lang={lang} peaks={peaks} trails={[]} />
			<Routes><Route path='*' element={<Where />} /></Routes>
		</MemoryRouter>,
	);
	return screen.getByRole('combobox');
}

describe('HomeSearch', () => {
	it('shows suggestions and opens the active one with the keyboard', () => {
		const input = setup();
		fireEvent.change(input, { target: { value: 'ry' } });
		expect(input).toHaveAttribute('aria-expanded', 'true');
		expect(screen.getAllByRole('option')).toHaveLength(3);
		expect(screen.getByRole('status')).toHaveTextContent('Podpowiedzi: 3');
		fireEvent.keyDown(input, { key: 'ArrowDown' });
		expect(input).toHaveAttribute('aria-activedescendant', screen.getAllByRole('option')[0].id);
		expect(screen.getAllByRole('option')[0]).toHaveAttribute('aria-selected', 'true');
		fireEvent.submit(input.closest('form'));
		expect(screen.getByTestId('where')).toHaveTextContent('/peaks/rychlebske');
	});

	it('scrolls the keyboard-selected suggestion into view', () => {
		const scrollIntoView = vi.fn();
		Element.prototype.scrollIntoView = scrollIntoView;
		const input = setup();
		fireEvent.change(input, { target: { value: 'ry' } });
		fireEvent.keyDown(input, { key: 'ArrowUp' });
		const options = screen.getAllByRole('option');
		expect(scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
		expect(scrollIntoView.mock.contexts.at(-1)).toBe(options.at(-1));
		delete Element.prototype.scrollIntoView;
	});

	it('keeps the keyboard selection until the pointer actually moves', () => {
		const input = setup();
		fireEvent.change(input, { target: { value: 'ry' } });
		fireEvent.keyDown(input, { key: 'ArrowDown' });
		const options = screen.getAllByRole('option');
		fireEvent.mouseEnter(options[1]);
		expect(options[0]).toHaveAttribute('aria-selected', 'true');
		fireEvent.mouseMove(options[1]);
		expect(options[1]).toHaveAttribute('aria-selected', 'true');
	});

	it('keeps the selected suggestion when the results are rebuilt', () => {
		const trails = [{ slug: 'ryn-trail', name: 'Ryn trail', peak_slug: 'ryn', peak_name: 'Ryn' }];
		const ui = (list) => (
			<MemoryRouter>
				<HomeSearch lang='pl' peaks={list} trails={trails} />
				<Routes><Route path='*' element={<Where />} /></Routes>
			</MemoryRouter>
		);
		const { rerender } = render(ui([]));
		const input = screen.getByRole('combobox');
		fireEvent.change(input, { target: { value: 'ry' } });
		fireEvent.keyDown(input, { key: 'ArrowDown' });
		rerender(ui(peaks));
		expect(screen.getByRole('option', { name: /Ryn trail/ })).toHaveAttribute('aria-selected', 'true');
		fireEvent.submit(input.closest('form'));
		expect(screen.getByTestId('where')).toHaveTextContent('/peaks/ryn?tab=trails&trail=ryn-trail');
	});

	it('submits the text to the peaks list without a selected suggestion', () => {
		const input = setup('en');
		fireEvent.change(input, { target: { value: 'zzz' } });
		expect(screen.getByRole('status')).toHaveTextContent('No suggestions');
		fireEvent.submit(input.closest('form'));
		expect(screen.getByTestId('where')).toHaveTextContent('/peaks?q=zzz');
	});

	it('closes on Escape and opens a suggestion on click', () => {
		const input = setup();
		fireEvent.change(input, { target: { value: 'rys' } });
		fireEvent.keyDown(input, { key: 'Escape' });
		expect(input).toHaveAttribute('aria-expanded', 'false');
		fireEvent.change(input, { target: { value: 'rych' } });
		fireEvent.click(screen.getByRole('option', { name: /Rychlebské hory/ }));
		expect(screen.getByTestId('where')).toHaveTextContent('/peaks/rychlebske');
	});
});
