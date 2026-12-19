# GroundWave Simulator

I'm a computer engineering student working on an electromagnetic waves course project, and I'd like a technical design for this topic: an interactive web app that simulates how radio waves reflect from and pass into the ground (air to soil boundary), and what that does to a mobile phone signal between a base station (BTS) and a mobile station (MS). PARAMETERS (editable in a side panel): f1 = 900 MHz (GSM), f2 = 1800 MHz (GSM), f3 = 6 GHz; eps0 = 1e-9/(36*pi) F/m, mu0 = 4*pi*1e-7 H/m, c = 3e8 m/s; air: eps1 = eps0, mu1 = mu0, sigma1 = 0; soil: eps2 = 81*eps0, mu2 = mu0; dry soil sigma2 = 0.001 S/m, wet soil sigma2 = 0.1 S/m (switchable); incidence angle theta_i from 0 deg (normal) to 90 deg (grazing) with adjustable step (default 5 deg for the table, fine step for plots); BTS height hT = 30 m, MS height hR = 1.5 m, distance d from 1 m to 5 km (log scale). FORMULAS (use exactly these, with complex numbers): w = 2*pi*f; beta1 = w*sqrt(mu1*eps1); beta2 = w*sqrt(mu2*eps2/2)*sqrt(sqrt(1+(sigma2/(w*eps2))^2)+1); alpha2 = w*sqrt(mu2*eps2/2)*sqrt(sqrt(1+(sigma2/(w*eps2))^2)-1); v2 = w/beta2; eta1 = sqrt(mu1/eps1); eta2 = sqrt(j*w*mu2/(sigma2+j*w*eps2)) (complex); Snell: theta_t = asin((beta1/beta2)*sin(theta_i)); Gamma_perp = (eta2*cos(theta_i) - eta1*cos(theta_t))/(eta2*cos(theta_i) + eta1*cos(theta_t)); tau_perp = 1 + Gamma_perp; Gamma_par = (eta2*cos(theta_t) - eta1*cos(theta_i))/(eta2*cos(theta_t) + eta1*cos(theta_i)); tau_par = 2*eta2*cos(theta_i)/(eta2*cos(theta_t) + eta1*cos(theta_i)); Brewster angle theta_B = atan(sqrt(eps2/eps0)). Two-ray link: R1 = sqrt(d^2+(hT-hR)^2), R2 = sqrt(d^2+(hT+hR)^2), theta_i = atan(d/(hT+hR)); E_direct = exp(-j*beta1*R1)/R1; E_reflected = Gamma*exp(-j*beta1*R2)/R2 with Gamma = Gamma_perp for horizontal polarization and Gamma = -Gamma_par for vertical polarization; E_total = E_direct + E_reflected, plotted as 20*log10(|E_total|) in dB together with the free-space line 20*log10(1/R1). WHAT TO SHOW: (1) Part 1 page: plots of |Gamma_perp|, |Gamma_par|, |tau_perp| and |tau_par| versus theta_i for the three frequencies, a marker at the Brewster angle, and a table of values at every step. (2) Part 2 page: received field in dB versus distance (log axis) for each frequency, comparing free space, vertical and horizontal polarization, dry or wet soil selectable. (3) A computed values card with w, beta1, beta2, alpha2, v2, eta1, eta2 and the loss tangent sigma2/(w*eps2). (4) A short plain-language explanation under each page and a final Conclusion section. (5) A diagram of the scenario: BTS tower, MS, direct ray and ground-reflected ray. DESIGN: clean modern engineering dashboard, light theme, clear labels with units, responsive on laptop and phone, all calculations in the browser in real time. Check that at normal incidence |Gamma| = 0.8 and tau = 0.2, and the Brewster angle is about 83.7 deg.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4bbc28ca-c225-4a31-a762-2f0171dc44c6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
