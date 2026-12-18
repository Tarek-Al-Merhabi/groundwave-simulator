import { describe, expect, it } from 'vitest';
import { abs, add, cx, defaults, div, fresnel, medium, mul, sqrt, twoRay } from '@/lib/physics';
describe('Course physics model', () => {
  const lossless = { ...defaults, drySigma: 0 };
  it('has reflection magnitude 0.8 at normal incidence for both polarizations', () => {
    for (const frequency of defaults.frequencies) { const r = fresnel(lossless,frequency,0); expect(abs(r.gp)).toBeCloseTo(0.8,12); expect(abs(r.ga)).toBeCloseTo(0.8,12); }
  });
  it('has transmission magnitude 0.2 at normal incidence for both polarizations', () => {
    for (const frequency of defaults.frequencies) { const r = fresnel(lossless,frequency,0); expect(abs(r.tp)).toBeCloseTo(0.2,12); expect(abs(r.ta)).toBeCloseTo(0.2,12); }
  });
  it('places the lossless Brewster angle near 83.7 degrees with zero parallel reflection', () => { const m = medium(lossless,900); expect(m.brewster).toBeCloseTo(83.659808,5); expect(abs(fresnel(lossless,900,m.brewster).ga)).toBeLessThan(1e-12); });
  it('includes conductivity in complex impedance and increases soil loss for wet soil', () => { const dry = medium(defaults,900), wet = medium({...defaults,soil:'wet'},900); expect(wet.loss / dry.loss).toBeCloseTo(100,10); expect(wet.alpha2).toBeGreaterThan(dry.alpha2); expect(wet.eta2.im).toBeGreaterThan(0); const etaSquared = mul(wet.eta2,wet.eta2); const denominator = wet.sigma**2 + (wet.w*defaults.soilEps*defaults.eps0)**2; expect(etaSquared.im).toBeCloseTo(wet.w*defaults.mu0*wet.sigma/denominator,8); expect(wet.beta2).toBeGreaterThan(dry.beta2); expect(wet.v2).toBeCloseTo(wet.w/wet.beta2,8); });
  it('uses tau perpendicular = 1 + Gamma perpendicular', () => { const r = fresnel(defaults,1800,45); expect(r.tp).toEqual(add(cx(1),r.gp)); });
  it('gives unit reflection and zero transmission at grazing incidence', () => { const r = fresnel(defaults,6000,90); expect(abs(r.gp)).toBeCloseTo(1,12); expect(abs(r.ga)).toBeCloseTo(1,12); expect(abs(r.tp)).toBe(0); expect(abs(r.ta)).toBe(0); });
  it('uses the requested two-ray lengths and opposite Gamma parallel sign for vertical', () => { const d = 1000, f = 900, m = medium(defaults,f), r = twoRay(defaults,f,d); expect(r.R1).toBeCloseTo(Math.sqrt(d*d+28.5**2),10); expect(r.R2).toBeCloseTo(Math.sqrt(d*d+31.5**2),10); expect(r.angle).toBeCloseTo(Math.atan(d/31.5)*180/Math.PI,10); const co = fresnel(defaults,f,r.angle); const phase = cx(Math.cos(m.beta1*r.R2)/r.R2,-Math.sin(m.beta1*r.R2)/r.R2); const er = mul(co.ga,phase); expect(r.vertical.re).toBeCloseTo(r.direct.re-er.re,12); expect(r.vertical.im).toBeCloseTo(r.direct.im-er.im,12); const eh = mul(co.gp,phase); expect(r.horizontal.re).toBeCloseTo(r.direct.re+eh.re,12); expect(r.h).toBeCloseTo(20*Math.log10(abs(r.horizontal)),10); expect(r.free).toBeCloseTo(20*Math.log10(1/r.R1),10); });
  it('handles complex square roots and division', () => { const result = sqrt(cx(3,-4)); expect(result).toEqual(cx(2,-1)); const squared = mul(result,result); expect(squared).toEqual(cx(3,-4)); expect(div(cx(1),cx(0,1))).toEqual(cx(0,-1)); });
});
