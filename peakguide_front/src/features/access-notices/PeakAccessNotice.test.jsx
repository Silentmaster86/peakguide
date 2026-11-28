import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PeakAccessNotice from './PeakAccessNotice';
import { accessNotices, accessNoticeLabels } from './notices';

const notice = accessNotices[0];
const peak = { id: 44, slug: 'sokolik-wielki', name: 'Sokolik Wielki' };

describe('reviewed peak access notice', () => {
  for (const lang of ['pl', 'en', 'ua', 'zh']) {
    it(`shows the dated source and a separate last-review date in ${lang}`, () => {
      render(<PeakAccessNotice peak={peak} lang={lang} />);
      expect(screen.getByRole('region', { name: notice.text[lang].title })).toBeVisible();
      expect(screen.getByText(notice.text[lang].body)).toBeVisible();
      expect(screen.getByText(accessNoticeLabels[lang].published)).toBeVisible();
      expect(screen.getByText(accessNoticeLabels[lang].reviewed)).toBeVisible();
      const times = document.querySelectorAll('time');
      expect([...times].map(t => t.dateTime)).toEqual(['2024-11-02', '2026-11-28']);
      expect([...times].every(t => t.textContent.trim())).toBe(true);
      const source = screen.getByRole('link', { name: accessNoticeLabels[lang].source });
      expect(source).toHaveAttribute('href', notice.source_url);
      expect(source).toHaveAttribute('rel', 'noopener noreferrer');
      expect(screen.getByRole('link', { name: accessNoticeLabels[lang].latest })).toHaveAttribute('href', notice.manager_url);
    });
  }

  it('requires both the reviewed ID and slug, regardless of a matching display name', () => {
    const { rerender } = render(<PeakAccessNotice peak={{ ...peak, id: 45 }} lang="pl" />);
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    rerender(<PeakAccessNotice peak={{ ...peak, slug: 'another-sokolik' }} lang="pl" />);
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    rerender(<PeakAccessNotice peak={null} lang="pl" />);
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });

  it('accepts a canonical string bigint ID returned by a client', () => {
    render(<PeakAccessNotice peak={{ ...peak, id: '44' }} lang="en" />);
    expect(screen.getByRole('region', { name: notice.text.en.title })).toBeVisible();
  });

  it('falls back to English for an unsupported interface language', () => {
    render(<PeakAccessNotice peak={peak} lang="unknown" />);
    expect(screen.getByRole('region', { name: notice.text.en.title })).toBeVisible();
    expect(screen.getByRole('link', { name: accessNoticeLabels.en.source })).toBeVisible();
  });
});
