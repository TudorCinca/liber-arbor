import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { sephiroth, paths, hebrewLetters, tarotCards } from '../data';

describe('Liber Arbor data integrity', () => {
  it('has 10 sephiroth', () => {
    expect(sephiroth).toHaveLength(10);
  });
  it('has 22 paths', () => {
    expect(paths).toHaveLength(22);
  });
  it('has 22 hebrew letters', () => {
    expect(hebrewLetters).toHaveLength(22);
  });
  it('has 22 tarot major arcana', () => {
    expect(tarotCards).toHaveLength(22);
  });
  it('every path connects two known sephiroth', () => {
    const ids = new Set(sephiroth.map(s => s.id));
    for (const p of paths) {
      expect(ids.has(p.connects[0])).toBe(true);
      expect(ids.has(p.connects[1])).toBe(true);
    }
  });
  it('every path has a letter and tarot card', () => {
    const letterIds = new Set(hebrewLetters.map(l => l.id));
    const tarotIds = new Set(tarotCards.map(t => t.id));
    for (const p of paths) {
      expect(letterIds.has(p.hebrewLetterId)).toBe(true);
      expect(tarotIds.has(p.tarotId)).toBe(true);
    }
  });
});

describe('App smoke', () => {
  it('renders dashboard title', () => {
    render(<MemoryRouter initialEntries={['/']}><App /></MemoryRouter>);
    expect(screen.getAllByText(/LIBER ARBOR/i).length).toBeGreaterThan(0);
  });
});
