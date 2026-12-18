import { createContext, useContext, useState, type ReactNode } from 'react';
import { defaults, type Parameters } from '@/lib/physics';
const Context = createContext<{ p: Parameters; set: <K extends keyof Parameters>(key: K, value: Parameters[K]) => void; reset: () => void } | null>(null);
export function SimulationProvider({ children }: { children: ReactNode }) {
  const [p, setP] = useState<Parameters>(defaults);
  return <Context.Provider value={{ p, set: (key, value) => setP(prev => ({ ...prev, [key]: value })), reset: () => setP({ ...defaults, frequencies: [...defaults.frequencies] }) }}>{children}</Context.Provider>;
}
export function useSimulation() { const value = useContext(Context); if (!value) throw new Error('Simulation context missing'); return value; }
