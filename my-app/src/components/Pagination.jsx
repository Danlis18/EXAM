import { getPageRange } from '../utils/getPageRange';

export default function Pagination({ page, pages, onPageChange }) {
    const { prev, next, isFirst, isLast } = getPageRange(page, pages);

    return (
        <div className="pagination">
            <button type="button" disabled={isFirst} onClick={() => onPageChange(prev)}>Назад</button>
            <span>Сторінка {page} з {pages}</span>
            <button type="button" disabled={isLast} onClick={() => onPageChange(next)}>Вперед</button>
        </div>
    )
}