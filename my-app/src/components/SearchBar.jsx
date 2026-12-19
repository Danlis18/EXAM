import { useState } from 'react';

export default function SearchBar({ status, onSearch, onStatusChange }) {
    const [text, setText] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        onSearch(text.trim());
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Ім'я персонажа</label>
            <input
                type="text"
                id="name"
                placeholder="Наприклад, Rick"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">Знайти</button>

            <label htmlFor="status">Статус</label>
            <select id="status" value={status} onChange={(e) => onStatusChange(e.target.value)}>
                <option value="">Усі</option>
                <option value="alive">Живі</option>
                <option value="dead">Мертві</option>
                <option value="unknown">Невідомо</option>
            </select>
        </form>
    )
}