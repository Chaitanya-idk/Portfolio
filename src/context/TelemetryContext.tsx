import React, { createContext, useContext, useState } from 'react';

export type TelemetryMode = 'cruise' | 'overdrive' | 'stealth';

interface TelemetryContextValue {
  mode: TelemetryMode;
  setMode: (mode: TelemetryMode) => void;
}

const TelemetryContext = createContext<TelemetryContextValue>({
  mode: 'cruise',
  setMode: () => {},
});

export const TelemetryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<TelemetryMode>('cruise');
  return (
    <TelemetryContext.Provider value={{ mode, setMode }}>
      {children}
    </TelemetryContext.Provider>
  );
};

export function useTelemetryMode(): TelemetryContextValue {
  return useContext(TelemetryContext);
}
