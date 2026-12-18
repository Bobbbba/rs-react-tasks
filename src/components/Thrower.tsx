interface ThrowerProps {
  shouldThrow?: boolean;
}

export function Thrower({ shouldThrow = true }: ThrowerProps) {
  if (shouldThrow) {
    throw new Error('Тестовая ошибка');
  }
  return <p>Всё хорошо</p>;
}
