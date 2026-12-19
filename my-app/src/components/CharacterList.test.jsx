import CharacterList from './CharacterList';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';


const characters = [
  { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'rick.jpeg' },
  { id: 2, name: 'Birdperson', status: 'Dead', species: 'Alien', image: 'bird.jpeg' },
];


describe('CharacterList', () => {
  it('показує картку для кожного персонажа', () => {

    render(<CharacterList characters={characters} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('у картці є фото, ім\'я, статус українською і вид', () => {

    render(<CharacterList characters={[characters[0]]} />);

    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute('src', 'rick.jpeg');
    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText(/живий/i)).toBeInTheDocument();
    expect(screen.getByText(/human/i)).toBeInTheDocument();
  });

  it('порожній список показує повідомлення', () => {
    
    render(<CharacterList characters={[]} />);

    expect(screen.getByText('Нічого не знайдено')).toBeInTheDocument();
    expect(screen.queryByRole('listitem')).toBeNull();
  });
});
