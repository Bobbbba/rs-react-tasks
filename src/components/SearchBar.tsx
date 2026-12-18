import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (city: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSearch(trimmed);
  };

  return (
    <search>
      <form onSubmit={handleSubmit}>
        <label htmlFor="city-input">Город</label>
        <input
          id="city-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Например, Минск"
        />
        <button type="submit">Найти</button>
      </form>
    </search>
  );
}
