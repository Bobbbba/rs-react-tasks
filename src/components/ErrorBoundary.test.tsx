import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ErrorBoundary } from './ErrorBoundary';
import { Thrower } from './Thrower';

describe('ErrorBoundary', () => {
  // Подавляем console.error на время тестов, чтобы вывод не засорялся
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it('рендерит дочерние компоненты, если ошибки нет', () => {
    render(
      <ErrorBoundary>
        <p>Всё хорошо</p>
      </ErrorBoundary>,
    );
    expect(screen.getByText('Всё хорошо')).toBeInTheDocument();
  });

  it('показывает fallback при ошибке в дочернем компоненте', () => {
    render(
      <ErrorBoundary>
        <Thrower shouldThrow />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/что-то пошло не так/iu)).toBeInTheDocument();
  });

  it('показывает кастомный fallback, если он передан', () => {
    render(
      <ErrorBoundary fallback={<p>Кастомная ошибка</p>}>
        <Thrower shouldThrow />
      </ErrorBoundary>,
    );
    expect(screen.getByText('Кастомная ошибка')).toBeInTheDocument();
  });
});
