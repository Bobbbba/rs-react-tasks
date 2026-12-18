import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { UnitToggle } from './UnitToggle';

describe('UnitToggle', () => {
  it('вызывает onChange при клике на °F', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<UnitToggle unit="C" onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: /°f/iu }));

    expect(onChange).toHaveBeenCalledWith('F');
  });

  it('помечает активную единицу через aria-pressed', () => {
    render(<UnitToggle unit="C" onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: /°c/iu })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /°f/iu })).toHaveAttribute('aria-pressed', 'false');
  });
});
