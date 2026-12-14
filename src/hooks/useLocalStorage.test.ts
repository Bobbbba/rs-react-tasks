import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';
import { beforeEach, describe, expect, it } from 'vitest';

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });
  it('должен возвращать начальное значение, если в localStorage пусто', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'default'));

    expect(result.current[0]).toBe('default');
  });

  it('должен читать существующее значение из localStorage', () => {
    window.localStorage.clear();
    window.localStorage.setItem('test-key', JSON.stringify('saved-value'));

    const { result } = renderHook(() => useLocalStorage('test-key', 'default'));

    expect(result.current[0]).toBe('saved-value');
  });
  it('должен обновлять состояние и записывать в localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'default'));

    act(() => {
      result.current[1]('new-value');
    });
    expect(result.current[0]).toBe('new-value');

    expect(window.localStorage.getItem('test-key')).toBe(JSON.stringify('new-value'));
  });
});
