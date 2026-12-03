import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import HikeJourney from './HikeJourney';

const rysy = {
  slug: 'rysy-palenica-czerwony-wejscie', peak_id: 16, name: 'Rysy z Palenicy Białczańskiej',
  start_point_name: 'Palenica Białczańska', distance_km: 12.8, time_min: 405,
};

const renderJourney = (props) => render(<MemoryRouter><HikeJourney lang='pl' {...props} /></MemoryRouter>);

function mockReducedMotion(matches) {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches, addEventListener() {}, removeEventListener() {} }));
}

afterEach(() => vi.unstubAllGlobals());

describe('HikeJourney', () => {
  it('uses catalogue data for the title, distance, time and link', () => {
    const { container } = renderJourney({ trail: rysy });
    expect(container.querySelector('section#journey.home-journey')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: rysy.name })).toBeInTheDocument();
    expect(screen.getByText('12,8 km')).toBeInTheDocument();
    expect(screen.getByText('6 h 45 min')).toBeInTheDocument();
    expect(screen.getByText('Palenica Białczańska')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Zobacz trasę/ })).toHaveAttribute('href', '/peaks/rysy?tab=trails&trail=rysy-palenica-czerwony-wejscie');
    expect(screen.queryByText(/Bula/)).not.toBeInTheDocument();
  });

  it('uses the selected summit and never shows Rysy checkpoints on another ascent', () => {
    const trail = { slug: 'leskowiec-rzyki-mydlarze-wejscie', peak_slug: 'leskowiec', peak_name: 'Leskowiec', start_point_name: 'Rzyki', name: 'Wejście na Leskowiec' };
    renderJourney({ trail });
    expect(screen.getByRole('heading', { name: trail.name })).toBeVisible();
    expect(screen.getByText('Leskowiec')).toBeVisible();
    expect(screen.queryByText(/Morskie Oko/)).not.toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/peaks/leskowiec?tab=trails&trail=' + trail.slug);
  });

  it('hides missing catalogue values', () => {
    renderJourney({ trail: { ...rysy, distance_km: null, time_min: null } });
    expect(screen.queryByText('dystans')).not.toBeInTheDocument();
    expect(screen.queryByText('czas')).not.toBeInTheDocument();
  });

  it('falls back to the peak page without the trail', () => {
    renderJourney({ trail: null });
    expect(screen.getByRole('heading', { name: 'Szlak na Rysy' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Zobacz Rysy/ })).toHaveAttribute('href', '/peaks/rysy');
    expect(screen.queryByText('dystans')).not.toBeInTheDocument();
    expect(screen.queryByText('Palenica Białczańska')).not.toBeInTheDocument();
  });

  it('shows the summit state with reduced motion', () => {
    mockReducedMotion(true);
    const { container } = renderJourney({ trail: rysy, lang: 'en' });
    expect(container.querySelector('.home-journey--static')).toBeInTheDocument();
    expect(screen.getByText('2,499')).toBeInTheDocument();
    expect(container.querySelectorAll('.hj-steps li.is-on')).toHaveLength(4);
  });
});
