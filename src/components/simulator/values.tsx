import { useState } from 'react';
import { useSimulation } from './context';
import { medium, frequencyLabel, sci, fresnel, abs } from '@/lib/physics';
export function ComputedValues() {
  const { p } = useSimulation(); const [index,setIndex] = useState(0); const f = p.frequencies[index] ?? 900; const m = medium(p,f);
  const rows = [['Angular frequency','ω',sci(m.w),'rad/s'],['Air phase constant','β₁',sci(m.beta1),'rad/m'],['Soil phase constant','β₂',sci(m.beta2),'rad/m'],['Soil attenuation','α₂',sci(m.alpha2),'Np/m'],['Soil phase velocity','v₂',sci(m.v2),'m/s'],['Air impedance','η₁',sci(m.eta1),'Ω'],['Soil impedance','η₂',`${sci(m.eta2.re)} ${m.eta2.im < 0 ? "−" : "+"} j${sci(Math.abs(m.eta2.im))}`,'Ω'],['Loss tangent','tan δ',sci(m.loss,5),'']];
  return <section className="card computed-card"><div className="card-title"><h2>Computed values</h2><span className="tiny-badge">SI units</span></div><div className="mini-tabs">{p.frequencies.map((fr,i) => <button key={i} onClick={() => setIndex(i)} aria-pressed={i === index} className={i === index ? 'active' : ''}>{frequencyLabel(fr)}</button>)}</div><dl>{rows.map(([label,symbol,value,unit]) => <div key={symbol}><dt title={label}>{symbol}<span>{label}</span></dt><dd>{value} <small>{unit}</small></dd></div>)}</dl></section>;
}
export function Stats() { const { p } = useSimulation(); const m = medium(p,p.frequencies[0] ?? 900), f = fresnel(p,p.frequencies[0] ?? 900,p.angle);
  return <div className="stats-grid"><div className="stat"><span>BREWSTER ANGLE</span><strong>{m.brewster.toFixed(2)}<small>°</small></strong><p>Lossless dielectric reference</p></div><div className="stat"><span>REFLECTION AT {p.angle}°</span><strong>{abs(f.gp).toFixed(3)}<small> |Γ⊥|</small></strong><p>Horizontal · {frequencyLabel(p.frequencies[0] ?? 900)}</p></div><div className="stat"><span>TRANSMISSION ANGLE</span><strong>{f.thetaT.toFixed(2)}<small>°</small></strong><p>Refracted toward the normal</p></div><div className="stat"><span>GROUND CONDITION</span><strong className="soil-stat">{p.soil === 'dry' ? 'Dry soil' : 'Wet soil'}<span className="live-dot"/></strong><p>σ₂ = {m.sigma} S/m · εᵣ = {p.soilEps}</p></div></div>;
}
