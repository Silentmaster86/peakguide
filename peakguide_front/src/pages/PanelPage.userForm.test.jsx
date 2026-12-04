vi.mock('../features/summits/PersonalSummits', () => ({ default: () => null }));
import { HelmetProvider } from 'react-helmet-async';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import PanelPage from './PanelPage';
import { sendMessage } from '../api/messages';
vi.mock('./AdminTools', () => ({ default: () => null }));

vi.mock('../auth/useAuth', () => ({ useAuth: () => ({ status: 'authed', user: { email: 'test@example.com', is_admin: false } }) }));
vi.mock('../api/messages', () => ({ sendMessage: vi.fn() }));
vi.mock('../features/adminMessages/AdminMessagesSection', () => ({ default: () => null }));
vi.mock('../features/adminPeaks/AdminPeaksSection', () => ({ default: () => null }));
vi.mock('../features/adminUsers/AdminUsersSection', () => ({ default: () => null }));
beforeEach(() => vi.resetAllMocks());
it('rejects a short trimmed message before sending', async () => {
  render(<HelmetProvider><PanelPage lang='en' /></HelmetProvider>);
  expect(screen.queryByRole('button', { name: 'Peaks' })).not.toBeInTheDocument();
  const input = screen.getByLabelText('Message');
  fireEvent.change(input, { target: { value: '  ab  ' } });
  fireEvent.submit(input.closest('form'));
  expect(await screen.findByRole('alert')).toHaveTextContent('5–5000');
  expect(sendMessage).not.toHaveBeenCalled();
});
it('keeps the draft after a network error and allows a successful retry', async () => {
  sendMessage.mockRejectedValueOnce(new Error('internal detail')).mockResolvedValueOnce({ ok: true });
  render(<HelmetProvider><PanelPage lang='en' /></HelmetProvider>);
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Message'), 'Please verify this trail.');
  fireEvent.submit(screen.getByLabelText('Message').closest('form'));
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not send');
  expect(screen.getByLabelText('Message')).toHaveValue('Please verify this trail.');
  fireEvent.submit(screen.getByLabelText('Message').closest('form'));
  expect(await screen.findByRole('status')).toBeVisible();
  expect(sendMessage).toHaveBeenCalledTimes(2);
});
