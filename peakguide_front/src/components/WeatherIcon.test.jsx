import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import WeatherIcon from './WeatherIcon';

describe('WeatherIcon', () => {
  it('stays static by default', () => {
    const { container } = render(<WeatherIcon kind='rain' />);
    expect(container.querySelector('svg')).not.toHaveClass('wx-anim');
  });

  it('animates only when requested', () => {
    const { container } = render(<WeatherIcon kind='thunder' animated className='x' />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('wx-anim', 'wx-anim--thunder', 'x');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
  });
});
