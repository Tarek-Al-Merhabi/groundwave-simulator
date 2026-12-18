import { useSimulation } from './context';
export function Scenario() {
  const { p } = useSimulation();
  return <section className="card scenario-card"><div className="card-title"><h2>One boundary. Two paths.</h2><span className="subtle">Air → soil</span></div><svg viewBox="0 0 660 180" role="img" aria-label="BTS tower and mobile station with direct and ground-reflected radio-wave paths">
    <defs><pattern id="soil-hatch" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10L10 0" className="soil-hatch"/></pattern><marker id="ray-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--primary)"/></marker></defs>
    <rect x="20" y="133" width="620" height="28" fill="url(#soil-hatch)"/><line x1="20" x2="640" y1="133" y2="133" className="ground-line"/>
    <path d="M90 133L110 37L130 133M99 89L122 89M103 67L118 67M96 111L126 111M99 89L126 111M103 67L122 89M96 111L130 133M99 89L90 133M103 67L96 111" className="tower"/>
    <line x1="110" x2="110" y1="37" y2="25" className="tower"/><circle cx="110" cy="23" r="4" className="tower-dot"/><path d="M98 14Q89 23 98 32M122 14Q131 23 122 32M92 8Q77 23 92 38M128 8Q143 23 128 38" className="signal-arcs"/>
    <path d="M118 36L569 116" className="direct-ray" markerEnd="url(#ray-arrow)"/><path d="M118 36L430 133L569 116" className="reflected-ray"/>
    <line x1="430" x2="430" y1="86" y2="133" className="normal-line"/><path d="M430 110Q415 111 410 126" className="angle-arc"/><text x="410" y="108" className="diagram-text">θᵢ</text>
    <rect x="571" y="102" width="12" height="28" rx="3" className="phone"/><line x1="575" x2="580" y1="125" y2="125" className="tower"/>
    <text x="148" y="45" className="diagram-label">BTS</text><text x="148" y="61" className="diagram-text">hT = {p.hT} m</text><text x="592" y="107" className="diagram-label">MS</text><text x="592" y="123" className="diagram-text">{p.hR} m</text>
    <text x="325" y="61" className="direct-label">Direct ray · R₁</text><text x="256" y="115" className="reflected-label">Reflected ray · R₂</text><text x="32" y="120" className="diagram-text">Air · εᵣ = {p.airEps}</text><text x="32" y="153" className="diagram-text">{p.soil === 'dry' ? 'Dry' : 'Wet'} soil · εᵣ = {p.soilEps} · σ = {p.soil === 'dry' ? p.drySigma : p.wetSigma} S/m</text>
    <line x1="110" x2="577" y1="174" y2="174" className="dimension-line"/><text x="343" y="171" textAnchor="middle" className="diagram-text">Separation distance d</text>
  </svg></section>;
}
