import { useContext } from 'react';
import { CampeonesContext } from '../context/CampeonesContext';

export function useCampeones() {
  const context = useContext(CampeonesContext);
  if (context === null) {
    throw new Error('useCampeones debe usarse dentro de <CampeonesProvider>');
  }
  return context;
}