import { useEffect, useState } from 'react';
import { getCharacters } from './api/characters';
import SearchBar from './components/SearchBar';
import CharacterList from './components/CharacterList';
import Pagination from './components/Pagination';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);

  const [characters, setCharacters] = useState([]);
  const [pages, setPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadCharacters() {
      setLoading(true);
      setError(null);

      try {
        const data = await getCharacters({ name, status, page });

        if (!cancelled) {
          setCharacters(data.characters);
          setPages(data.pages);
          setLoading(false);
        }
      } 
      catch {
        if (!cancelled) {
          setError('Не вдалося завантажити персонажів. Зачекайте 10 секунд і спробуйте ще раз');
          setLoading(false);
        }
      }
    }

    loadCharacters();

    return () => {
      cancelled = true;
    };
  }, 
  [name, status, page, retry]);

  function handleSearch(newName) {
    setName(newName);
    setPage(1);
  }

  function handleStatusChange(newStatus) {
    setStatus(newStatus);
    setPage(1);
  }

  function renderContent() {
    if (loading) {
      return <p role="status">Завантаження...</p>;
    }

    if (error) {
      return (
        <div role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => setRetry(retry + 1)}>Повторити</button>
        </div>
      );
    }

    return (
      <>
        <CharacterList characters={characters} />
        {pages > 0 && <Pagination page={page} pages={pages} onPageChange={setPage} />}
      </>
    );
  }

  return (
    <main>
      <h1>Персонажі</h1>
      <SearchBar status={status} onSearch={handleSearch} onStatusChange={handleStatusChange} />
      {renderContent()}
    </main>
  );
}

export default App;