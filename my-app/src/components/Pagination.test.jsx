import Pagination from './Pagination';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Pagination', () => {
  it('на першій сторінці кнопка «Назад» заблокована', () => {
    render(<Pagination page={1} pages={3} />);

    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Вперед' })).toBeEnabled();
  });

  it('на останній сторінці кнопка «Вперед» заблокована', () => {
    render(<Pagination page={3} pages={3} />);

    expect(screen.getByRole('button', { name: 'Назад' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Вперед' })).toBeDisabled();
  });

  it('кнопки передають номер потрібної сторінки', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination page={2} pages={3} onPageChange={onPageChange} />);

    await user.click(screen.getByRole('button', { name: 'Вперед' }));
    expect(onPageChange).toHaveBeenCalledWith(3);

    await user.click(screen.getByRole('button', { name: 'Назад' }));
    expect(onPageChange).toHaveBeenCalledWith(1);
  });
});
