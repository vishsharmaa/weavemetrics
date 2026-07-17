import { FiltersProvider } from './context/FiltersContext';
import { Dashboard } from './pages/Dashboard';

export default function App() {
  return (
    <FiltersProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="app-header">
        <span className="leaf" aria-hidden="true">🌿</span>
        <h1>WeaveMetrics</h1>
        <span className="tagline">Supply-chain carbon dashboard</span>
      </header>
      <main id="main">
        <Dashboard />
      </main>
    </FiltersProvider>
  );
}
