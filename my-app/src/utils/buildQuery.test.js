import { buildQuery } from './buildQuery';
import { describe, expect, it } from 'vitest';


describe('buildQuery', () => {
  it('формує рядок з усіма параметрами', () => {

    const result = buildQuery({
      name: 'rick',
      status: 'alive',
      page: 2 
    });

    expect(result).toBe('name=rick&status=alive&page=2');
  });

  it('пропускає порожні параметри', () => {
    const result = buildQuery({
       name: '',
       status: '',
       page: 1 
      });
    
    expect(result).toBe('page=1');
  });

  it('коли пераметрів немає повертає порожній рядок', () => {
    
    expect(buildQuery({})).toBe('');
  });

  it('розуміє спецсимволи', () => {
    const result = buildQuery({ 
      name: 'rick & morty' 
    });
    
    expect(result).toBe('name=rick+%26+morty');
  });
});
