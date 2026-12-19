import { getPageRange } from './getPageRange';
import { describe, expect, it } from 'vitest';

describe('getPageRange', () => {
  it('перша сторінка - кнопка назад не працює', () => {

    expect(getPageRange(1, 42)).toEqual({
      prev: 1,
      next: 2,
      isFirst: true,
      isLast: false 
    });
  });

  it('сторінка посередині', () => {

    expect(getPageRange(5, 42)).toEqual({ 
      prev: 4, 
      next: 6, 
      isFirst: false,
      isLast: false 
    });
  });

  it('остання сторінка - кнопка вперед не працює', () => {

    expect(getPageRange(42, 42)).toEqual({ 
      prev: 41, 
      next: 42, 
      isFirst: false, 
      isLast: true 
    });
  });

  it('коли сторінка одна, то вона є і першою одночасно і останьою', () => {
    
    expect(getPageRange(1, 1)).toEqual({ 
      prev: 1,
      next: 1,
      isFirst: true,
      isLast: true 
    });
  });
});
