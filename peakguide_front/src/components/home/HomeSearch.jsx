import { useEffect, useId, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { localeFor } from '../../utils/format';
import { MIN_QUERY, searchCatalogue } from './homeSearch';

const LABELS = {
	pl: { label: 'Szukaj szczytu, pasma lub trasy', placeholder: 'Np. Rysy, Tatry, Śnieżka…', submit: 'Szukaj', peak: 'Szczyty', range: 'Pasma', trail: 'Trasy', none: 'Brak podpowiedzi. Naciśnij Enter, aby szukać wśród szczytów.', count: (n) => `Podpowiedzi: ${n}. Wybierz strzałkami i zatwierdź Enterem.` },
	en: { label: 'Search for a peak, range or trail', placeholder: 'E.g. Rysy, Tatra, Ben Nevis…', submit: 'Search', peak: 'Peaks', range: 'Ranges', trail: 'Trails', none: 'No suggestions. Press Enter to search peaks.', count: (n) => `${n} suggestions. Use the arrow keys and press Enter.` },
	ua: { label: 'Шукайте вершину, хребет або маршрут', placeholder: 'Напр. Рисы, Татри, Снєжка…', submit: 'Шукати', peak: 'Вершини', range: 'Хребти', trail: 'Маршрути', none: 'Немає підказок. Натисніть Enter, щоб шукати серед вершин.', count: (n) => `Підказок: ${n}. Оберіть стрілками й натисніть Enter.` },
	zh: { label: '搜索山峰、山脉或路线', placeholder: '例如 Rysy、Tatry、Śnieżka…', submit: '搜索', peak: '山峰', range: '山脉', trail: '路线', none: '没有建议。按回车键搜索山峰。', count: (n) => `${n} 条建议。使用方向键选择，按回车确认。` },
};

const GROUPS = ['peak', 'range', 'trail'];

export default function HomeSearch({ lang = 'pl', peaks = [], trails = [] }) {
	const l = LABELS[lang] || LABELS.pl;
	const navigate = useNavigate();
	const id = useId();
	const listId = `${id}-list`;
	const optionId = (index) => `${id}-option-${index}`;
	const [query, setQuery] = useState('');
	const [open, setOpen] = useState(false);
	const [activeId, setActiveId] = useState(null);

	const results = useMemo(() => searchCatalogue({ peaks, trails }, query, localeFor(lang)), [peaks, trails, query, lang]);
	const hasQuery = query.trim().length >= MIN_QUERY;
	const expanded = open && results.length > 0;
	// Track the selection by id: results can be rebuilt (e.g. peaks loading after trails) under the same query.
	const active = results.findIndex((item) => item.id === activeId);
	const setActive = (index) => setActiveId(results[index]?.id ?? null);

	useEffect(() => {
		if (!expanded || active < 0) return;
		document.getElementById(`${id}-option-${active}`)?.scrollIntoView?.({ block: 'nearest' });
	}, [expanded, active, id]);

	const go = (to) => {
		setOpen(false);
		setActive(-1);
		navigate(to);
	};

	const onSubmit = (event) => {
		event.preventDefault();
		if (expanded && active >= 0) return go(results[active].to);
		const q = query.trim();
		return go(q ? `/peaks?q=${encodeURIComponent(q)}` : '/peaks');
	};

	const onKeyDown = (event) => {
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			if (!results.length) return;
			event.preventDefault();
			const step = event.key === 'ArrowDown' ? 1 : -1;
			setOpen(true);
			const next = (expanded ? active : -1) + step;
			if (next >= results.length) setActive(-1);
			else if (next < -1) setActive(results.length - 1);
			else setActive(next);
		} else if (event.key === 'Escape') {
			event.preventDefault();
			if (open) {
				setOpen(false);
				setActive(-1);
			} else setQuery('');
		}
	};

	return (
		<div className='home-search'>
			<form className='home-search-form' role='search' onSubmit={onSubmit}>
				<label className='home-search-label' htmlFor={`${id}-input`}>{l.label}</label>
				<svg className='home-search-icon' viewBox='0 0 24 24' aria-hidden='true' focusable='false'>
					<circle cx='11' cy='11' r='7' />
					<path d='m20 20-4-4' />
				</svg>
				<input
					id={`${id}-input`}
					type='search'
					role='combobox'
					aria-autocomplete='list'
					aria-expanded={expanded}
					aria-controls={listId}
					aria-activedescendant={expanded && active >= 0 ? optionId(active) : undefined}
					autoComplete='off'
					spellCheck={false}
					enterKeyHint='search'
					placeholder={l.placeholder}
					value={query}
					onChange={(event) => {
						setQuery(event.target.value);
						setOpen(true);
						setActive(-1);
					}}
					onFocus={() => setOpen(true)}
					onBlur={() => setOpen(false)}
					onKeyDown={onKeyDown}
				/>
				<button type='submit' className='home-search-submit'>{l.submit}</button>
			</form>

			<div id={listId} className='home-search-list' role='listbox' aria-label={l.label} hidden={!expanded}>
				{GROUPS.map((type) => {
					const items = results.filter((item) => item.type === type);
					if (!items.length) return null;
					return (
						<div key={type} className='home-search-group' role='group' aria-label={l[type]}>
							<div className='home-search-heading' aria-hidden='true'>{l[type]}</div>
							{items.map((item) => {
								const itemIndex = results.indexOf(item);
								return (
									<div
										key={item.id}
										id={optionId(itemIndex)}
										role='option'
										aria-selected={itemIndex === active}
										className='home-search-option'
										onMouseDown={(event) => event.preventDefault()}
										onMouseMove={() => setActive(itemIndex)}
										onClick={() => go(item.to)}
									>
										<strong>{item.label}</strong>
										{item.detail && <span>{item.detail}</span>}
									</div>
								);
							})}
						</div>
					);
				})}
			</div>

			{open && hasQuery && !results.length && <div className='home-search-empty' aria-hidden='true'>{l.none}</div>}
			<p className='home-search-status' role='status'>{open && hasQuery ? (results.length ? l.count(results.length) : l.none) : ''}</p>
		</div>
	);
}
