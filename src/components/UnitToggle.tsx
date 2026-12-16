interface UnitToggleProps {
  unit: 'C' | 'F';
  onChange: (unit: 'C' | 'F') => void;
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <fieldset aria-label="Единицы измерения">
      <button type="button" aria-pressed={unit === 'C'} onClick={() => onChange('C')}>
        °C
      </button>
      <button type="button" aria-pressed={unit === 'F'} onClick={() => onChange('F')}>
        °F
      </button>
    </fieldset>
  );
}
