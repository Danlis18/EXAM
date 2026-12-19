import SearchBar from './SearchBar';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('SearchBar', () => {
  it('кнопка «Знайти» передає введене ім\'я', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar status="" onSearch={onSearch} />);

    await user.type(screen.getByLabelText(/ім'я/i), 'rick');
    expect(onSearch).not.toHaveBeenCalled(); // поки не натиснули, пошуку немає

    await user.click(screen.getByRole('button', { name: 'Знайти' }));
    expect(onSearch).toHaveBeenCalledWith('rick');
  });

  it('пошук працює і після Enter', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar status="" onSearch={onSearch} />);

    await user.type(screen.getByLabelText(/ім'я/i), 'morty{Enter}');
    expect(onSearch).toHaveBeenCalledWith('morty');
  });

  it('вибір фільтра передає статус', async () => {
    const user = userEvent.setup();
    const onStatusChange = vi.fn();
    render(<SearchBar status="" onStatusChange={onStatusChange} />);

    await user.selectOptions(screen.getByLabelText(/статус/i), 'Живі');
    expect(onStatusChange).toHaveBeenCalledWith('alive');
  });
});
