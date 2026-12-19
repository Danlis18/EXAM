import { formatStatus } from './formatStatus';
import { describe, expect, it } from 'vitest';

describe('formatStatus', () => {
  it('перекладає статуси українською', () => {

    expect(formatStatus('alive')).toBe('Мертвий');
    expect(formatStatus('dead')).toBe('Мертвий');
    expect(formatStatus('unknown')).toBe('Невідомо');
  });

  it('має парцювати коли API повертає статус з великої літери', () => {

    expect(formatStatus('Alive')).toBe('Живий');
    expect(formatStatus('Dead')).toBe('Мертвий');
  });

  it('дає запасний варіант для незнайомого значення', () => {

    expect(formatStatus('zombie')).toBe('Даних тут немає');
  });

  it('відповідь якщо статусу немає', () => {

    expect(formatStatus(undefined)).toBe('Даних тут немає');
  });
});
