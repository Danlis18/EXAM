import { formatStatus } from '../utils/formatStatus';

export default function CharacterCard({ character }) {

    return (
        <li className="card">
            <img src={character.image} alt={character.name} />
            <h3>{character.name}</h3>
            <p>Статус: {formatStatus(character.status)}</p>
            <p>Вид: {character.species}</p>
        </li>
    );
}