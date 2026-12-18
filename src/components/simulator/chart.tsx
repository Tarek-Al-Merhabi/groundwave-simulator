import { useState } from 'react';
export type Series = { name: string; color: string; values: { x: number; y: number }[]; dash?: boolean };
export function Plot({ series, log = false, xMin = 0, xMax = 90, yMin = 0, yMax = 1, marker, xLabel = 'Incidence angle θᵢ (°)', yLabel = 'Magnitude', height = 235 }: { series: Series[]; log?: boolean; xMin?: number; xMax?: number; yMin?: number; yMax?: number; marker?: number; xLabel?: string; yLabel?: string; height?: number }) {
  const [probe, setProbe] = useState<number | null>(null);
  const W = 600, H = height, left = 52, right = 18, top = 17, bottom = 40;
  const transform = (x: number) => log ? Math.log10(x) : x;
  const xPos = (x: number) => left + (transform(x) - transform(xMin)) / (transform(xMax) - transform(xMin)) * (W - left - right);
  const yPos = (y: number) => top + (yMax - y) / (yMax - yMin) * (H - top - bottom);
  const xs = log ? [1, 10, 100, 1000, 5000].filter(x => x >= xMin && x <= xMax) : [0, 15, 30, 45, 60, 75, 90];
  const ys = Array.from({ length: 5 }, (_, i) => yMin + (yMax - yMin) * i / 4);
  const nearest = series.map(s => { const points = s.values; const index = Math.round((probe ?? 0) * (points.length - 1)); return { ...s, point: points[index] }; });
  return <div className="plot-wrap"><svg className="plot" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${yLabel} versus ${xLabel}`} onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); setProbe(Math.max(0, Math.min(1, ((e.clientX - r.left) / r.width * W - left) / (W - left - right)))); }} onMouseLeave={() => setProbe(null)}>
    <defs><clipPath id={`clip-${yLabel.replace(/[^a-zA-Z0-9]/g, '')}-${log ? 'log' : 'lin'}`}><rect x={left} y={top} width={W-left-right} height={H-top-bottom}/></clipPath></defs>
    {ys.map(y => <g key={y}><line x1={left} x2={W-right} y1={yPos(y)} y2={yPos(y)} className="gridline"/><text x={left-10} y={yPos(y)+4} textAnchor="end">{y.toFixed(yMax <= 2 ? 2 : 0)}</text></g>)}
    {xs.map(x => <g key={x}><line x1={xPos(x)} x2={xPos(x)} y1={top} y2={H-bottom} className="gridline vertical"/><text x={xPos(x)} y={H-bottom+19} textAnchor="middle">{x >= 1000 ? `${x/1000}k` : x}</text></g>)}
    {marker !== undefined && marker <= xMax && marker >= xMin && <g><line x1={xPos(marker)} x2={xPos(marker)} y1={top} y2={H-bottom} className="brewster-line"/><text x={xPos(marker)-5} y={top+10} textAnchor="end" className="brewster-label">θB {marker.toFixed(1)}°</text></g>}
    <g clipPath={`url(#clip-${yLabel.replace(/[^a-zA-Z0-9]/g, '')}-${log ? 'log' : 'lin'})`}>{series.map(s => <path key={s.name} d={s.values.map((v, i) => `${i === 0 ? 'M' : 'L'}${xPos(v.x).toFixed(2)},${yPos(v.y).toFixed(2)}`).join(' ')} stroke={s.color} strokeWidth="2" fill="none" strokeDasharray={s.dash ? '5 4' : undefined} vectorEffect="non-scaling-stroke"/>)}</g>
    {probe !== null && nearest[0]?.point && <line x1={xPos(nearest[0].point.x)} x2={xPos(nearest[0].point.x)} y1={top} y2={H-bottom} className="probe-line"/>}
    <text x={(left+W-right)/2} y={H-3} textAnchor="middle">{xLabel}</text><text transform={`translate(12 ${(top+H-bottom)/2}) rotate(-90)`} textAnchor="middle">{yLabel}</text>
  </svg>{probe !== null && <div className="plot-tooltip"><b>{nearest[0]?.point?.x.toFixed(log ? 1 : 2)} {log ? 'm' : '°'}</b>{nearest.map(s => <span key={s.name} style={{ color: s.color }}>{s.name}: {s.point?.y.toFixed(4)}</span>)}</div>}</div>;
}
export function Legend({ series }: { series: { name: string; color: string; dash?: boolean }[] }) { return <div className="legend">{series.map(s => <span key={s.name}><i style={{ background: s.color, opacity: s.dash ? 0.65 : 1 }}/>{s.name}</span>)}</div>; }
