import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import App from '../src/App.js';

it('shows a page not found message with a way back for an unknown address', () => {
  render(<MemoryRouter initialEntries={['/does-not-exist']}><App /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Go to Activities' })).toHaveAttribute('href', '/activities');
});
