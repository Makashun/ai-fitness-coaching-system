import { useEffect, useState } from 'react';
import { getApiHealth } from './services/api.js';

function App() {
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    getApiHealth()
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('unavailable'));
  }, []);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="FitPath home">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>FitPath</span>
        </a>
        <span className="prototype-label">Research prototype</span>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">PERSONAL FITNESS, THOUGHTFULLY DESIGNED</p>
          <h1 id="page-title">A stronger routine starts with understanding.</h1>
          <p className="intro">
            A research project exploring how personal goals and activity context
            can support clear, responsible fitness guidance.
          </p>
          <p className="safety-note">
            General fitness guidance only — not medical advice, diagnosis, or treatment.
          </p>
        </div>

        <aside className="status-card" aria-label="Development services">
          <p className="eyebrow">DEVELOPMENT STATUS</p>
          <h2>Project foundations</h2>
          <div className="service-row">
            <span>React interface</span>
            <span className="status-pill status-online">Ready</span>
          </div>
          <div className="service-row">
            <span>Express API</span>
            <span className={`status-pill status-${apiStatus}`}>
              {apiStatus === 'checking'
                ? 'Checking'
                : apiStatus === 'online'
                  ? 'Connected'
                  : 'Unavailable'}
            </span>
          </div>
          <p className="status-caption">
            No account, health profile, or recommendation features are enabled yet.
          </p>
        </aside>
      </section>

      <section className="foundation" aria-labelledby="foundation-title">
        <div>
          <p className="eyebrow">BUILT IN PHASE 1</p>
          <h2 id="foundation-title">A considered foundation for future research.</h2>
        </div>
        <div className="foundation-grid">
          <article>
            <span className="card-number">01</span>
            <h3>Personal context</h3>
            <p>Future guidance will account for goals, activity, and optional measurements.</p>
          </article>
          <article>
            <span className="card-number">02</span>
            <h3>Evidence first</h3>
            <p>Model choices will follow dataset research and reproducible evaluation.</p>
          </article>
          <article>
            <span className="card-number">03</span>
            <h3>Safety by design</h3>
            <p>Health information stays optional, measured, and handled with care.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default App;
