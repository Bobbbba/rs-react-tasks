/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
// import { WeatherCard } from './components/WeatherCard';
import { SearchBar } from './components/SearchBar';
function App() {
  return (
    <div>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={(city) => console.log('Search:', city)} />
    </div>
  );
}

export default App;
