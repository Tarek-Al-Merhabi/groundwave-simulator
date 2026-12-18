export type Complex = { re: number; im: number };
export const cx = (re: number, im = 0): Complex => ({ re, im });
export const add = (a: Complex, b: Complex) => cx(a.re + b.re, a.im + b.im);
export const scale = (a: Complex, k: number) => cx(a.re * k, a.im * k);
export const mul = (a: Complex, b: Complex) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
export const div = (a: Complex, b: Complex) => { const q = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / q, (a.im * b.re - a.re * b.im) / q); };
export const abs = (a: Complex) => Math.hypot(a.re, a.im);
export const sqrt = (a: Complex) => { const r = abs(a); return cx(Math.sqrt((r + a.re) / 2), (a.im < 0 ? -1 : 1) * Math.sqrt(Math.max(0, (r - a.re) / 2))); };
export const defaults = { frequencies: [900, 1800, 6000], eps0: 1e-9 / (36 * Math.PI), mu0: 4 * Math.PI * 1e-7, c: 3e8, airEps: 1, airMu: 1, soilEps: 81, soilMu: 1, drySigma: 0.001, wetSigma: 0.1, soil: 'dry' as 'dry' | 'wet', angle: 45, tableStep: 5, plotStep: 0.25, hT: 30, hR: 1.5, dMin: 1, dMax: 5000 };
export type Parameters = typeof defaults;
export function medium(p: Parameters, fMHz: number) {
  const w = 2 * Math.PI * fMHz * 1e6, eps1 = p.airEps * p.eps0, eps2 = p.soilEps * p.eps0, mu1 = p.airMu * p.mu0, mu2 = p.soilMu * p.mu0;
  const sigma = p.soil === 'dry' ? p.drySigma : p.wetSigma;
  const loss = sigma / (w * eps2), root = Math.sqrt(1 + loss * loss);
  const beta1 = w * Math.sqrt(mu1 * eps1), beta2 = w * Math.sqrt(mu2 * eps2 / 2) * Math.sqrt(root + 1);
  const alpha2 = w * Math.sqrt(mu2 * eps2 / 2) * Math.sqrt(root - 1);
  const eta1 = Math.sqrt(mu1 / eps1), eta2 = sqrt(div(cx(0, w * mu2), cx(sigma, w * eps2)));
  return { w, beta1, beta2, alpha2, v2: w / beta2, eta1, eta2, loss, sigma, brewster: Math.atan(Math.sqrt(eps2 / p.eps0)) * 180 / Math.PI };
}
export function fresnel(p: Parameters, fMHz: number, degrees: number) {
  const m = medium(p, fMHz), ti = degrees * Math.PI / 180;
  const snell = m.beta1 / m.beta2 * Math.sin(ti);
  // Requested real-beta Snell model: no real transmitted angle exists if |snell| > 1.
  const tt = Math.asin(Math.max(-1, Math.min(1, snell)));
  const ci = degrees === 90 ? 0 : Math.cos(ti), ct = Math.cos(tt);
  const a = scale(m.eta2, ci), b = cx(m.eta1 * ct);
  const gp = div(add(a, scale(b, -1)), add(a, b));
  const u = scale(m.eta2, ct), v = cx(m.eta1 * ci);
  const ga = div(add(u, scale(v, -1)), add(u, v));
  const tp = add(cx(1), gp), ta = div(scale(m.eta2, 2 * ci), add(u, v));
  return { gp, ga, tp, ta, thetaT: tt * 180 / Math.PI, validSnell: Math.abs(snell) <= 1 };
}
export function twoRay(p: Parameters, fMHz: number, d: number) {
  const m = medium(p, fMHz), R1 = Math.hypot(d, p.hT - p.hR), R2 = Math.hypot(d, p.hT + p.hR);
  const angle = Math.atan(d / (p.hT + p.hR)) * 180 / Math.PI;
  const { gp, ga } = fresnel(p, fMHz, angle);
  const direct = scale(cx(Math.cos(m.beta1 * R1), -Math.sin(m.beta1 * R1)), 1 / R1);
  const path = scale(cx(Math.cos(m.beta1 * R2), -Math.sin(m.beta1 * R2)), 1 / R2);
  const horizontal = add(direct, mul(gp, path)), vertical = add(direct, mul(scale(ga, -1), path));
  return { R1, R2, angle, direct, horizontal, vertical, free: 20 * Math.log10(1 / R1), h: 20 * Math.log10(Math.max(abs(horizontal), 1e-15)), v: 20 * Math.log10(Math.max(abs(vertical), 1e-15)) };
}
export const sci = (n: number, digits = 3) => n === 0 ? '0' : Math.abs(n) >= 1e4 || Math.abs(n) < 0.001 ? n.toExponential(digits) : n.toFixed(digits);
export const frequencyLabel = (f: number) => f >= 1000 ? `${f / 1000} GHz` : `${f} MHz`;
