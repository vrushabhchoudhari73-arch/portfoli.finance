import { createRoot } from 'react-dom/client';
import './styles.css';

function Portfolio() {
  return (
    <div className="portfolio">
      <header className="masthead">
        <span className="monogram" aria-hidden="true">VC</span>
        <span>Finance portfolio</span>
      </header>

      <main className="profile">
        <section className="intro" aria-labelledby="profile-name">
          <p className="eyebrow">MBA Finance student</p>
          <h1 id="profile-name">Vrushabh <em>Chaudhari</em></h1>
          <p className="bio">I’m building skills in financial analysis, reporting, and business operations.</p>
        </section>

        <section className="focus" aria-labelledby="focus-heading">
          <h2 className="eyebrow" id="focus-heading">Areas of focus</h2>
          <ul>
            <li><span aria-hidden="true">01</span> Financial analysis</li>
            <li><span aria-hidden="true">02</span> Reporting</li>
            <li><span aria-hidden="true">03</span> Business operations</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

const root = document.getElementById('root');

if (!root) {
  throw new Error('Missing portfolio root element');
}

createRoot(root).render(<Portfolio />);
