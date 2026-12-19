import { getCharacters } from './characters';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mockData = {
  info: {
    count: 2,
    pages: 1,
    next: null,
    prev: null 
    },
  results: [
    { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: '1.jpeg' },
    { id: 2, name: 'Morty Smith', status: 'Alive', species: 'Human', image: '2.jpeg' },
  ],
};

describe('getCharacters', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('успішна відповідь повертає список персонажів', async () => {
    
    global.fetch.mockResolvedValue({ 
        ok: true,
        status: 200,
        json: async () => mockData 
    });

    const result = await getCharacters({ page: 1 });

    expect(result.characters).toEqual(mockData.results);
    expect(result.pages).toBe(1);
  });

  it('fetch викликається з правильним URL', async () => {
    global.fetch.mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => mockData 
    });

    await getCharacters({
        name: 'rick',
        status: 'alive',
        page: 2
    });

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?name=rick&status=alive&page=2'
    );
  });

  it('404 має дати порожній список без помилки', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({ error: 'There is nothing here' }),
    });

    const result = await getCharacters({ name: 'zzz', page: 1 });

    expect(result.characters).toEqual([]);
    expect(result.pages).toBe(0);
  });

  it('відповідь 500 дає помилку', async () => {
    global.fetch.mockResolvedValue({
        ok: false,
        status: 500
    });

    await expect(getCharacters({ page: 1 })).rejects.toThrow('HTTP 500');
  });

  it('якщо немає мережі, кидає помилку', async () => {
    global.fetch.mockRejectedValue(new Error('Network error'));

    await expect(getCharacters({ pages: 1 })).rejects.toThrow('Network error');
  });
});
