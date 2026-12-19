import App from './App';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const rick = { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'rick.jpeg' };
const morty = { id: 2, name: 'Morty Smith', status: 'Alive', species: 'Human', image: 'morty.jpeg' };
const bird = { id: 3, name: 'Birdperson', status: 'Dead', species: 'Alien', image: 'bird.jpeg' };

// успішна відповідь API з потрібними персонажами
function okResponse(characters) {
  return {
    ok: true,
    status: 200,
    json: async () => ({ info: { pages: 3 }, results: characters }),
  };
}

describe('App', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
    global.fetch.mockResolvedValue(okResponse([rick, morty]));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('спочатку показує завантаження, потім картки', async () => {
    render(<App />);
    expect(screen.getByRole('status')).toHaveTextContent('Завантаження...');

    const cards = await screen.findAllByRole('listitem');
    expect(cards).toHaveLength(2);
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('пошук відправляє запит з іменем', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findAllByRole('listitem');

    await user.type(screen.getByLabelText(/ім'я/i), 'rick');
    await user.click(screen.getByRole('button', { name: 'Знайти' }));
    await screen.findAllByRole('listitem');

    expect(global.fetch).toHaveBeenLastCalledWith(
      'https://rickandmortyapi.com/api/character?name=rick&page=1'
    );
  });

  it('фільтр за статусом оновлює список', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('Rick Sanchez');

    global.fetch.mockResolvedValue(okResponse([bird]));
    await user.selectOptions(screen.getByLabelText('Статус'), 'Мертві');

    expect(await screen.findByText('Birdperson')).toBeInTheDocument();
    expect(screen.queryByText('Rick Sanchez')).toBeNull();
    expect(global.fetch).toHaveBeenLastCalledWith(
      'https://rickandmortyapi.com/api/character?status=dead&page=1'
    );
  });

  it('«Вперед» змінює сторінку, а новий пошук повертає на першу', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(await screen.findByRole('button', { name: 'Назад' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Вперед' }));
    expect(await screen.findByText('Сторінка 2 з 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Назад' })).toBeEnabled();

    await user.type(screen.getByLabelText(/ім'я/i), 'morty{Enter}');
    expect(await screen.findByText('Сторінка 1 з 3')).toBeInTheDocument();
  });

  it('порожній результат показує повідомлення', async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 404 });
    render(<App />);

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Вперед' })).toBeNull();
  });

  it('при помилці мережі «Повторити» робить новий запит', async () => {
    const user = userEvent.setup();
    global.fetch.mockRejectedValueOnce(new Error('Network error'));
    render(<App />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Повторити' }));

    expect(await screen.findAllByRole('listitem')).toHaveLength(2);
    expect(global.fetch).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
