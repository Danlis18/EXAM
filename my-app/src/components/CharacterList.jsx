import CharacterCard from './CharacterCard';

export default function CharacterList({ characters }) {
    if (characters.length == 0) {
        return <p>Нічого не знайдено</p>
    }

    return (
        <div>
            <ul className="characters">
                {characters.map((character) => (
                    <CharacterCard key={character.id} character={character} />
                ))}
            </ul>
        </div >
    )
}