import { useState, useEffect, useMemo } from 'react';
import { CampeonesContext } from './CampeonesContext';
const BASE = "https://ddragon.leagueoflegends.com";

export function CampeonesProvider({ children }) {
  const [campeones, setCampeones] = useState([]);
  const [version, setVersion] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        const resVersion = await fetch(`${BASE}/api/versions.json`);
        const [version] = await resVersion.json();
        const res = await fetch(`${BASE}/cdn/${version}/data/es_ES/champion.json`);
        const json = await res.json();
        setCampeones(Object.values(json.data));
        setVersion(version);
      } catch (e) {
        setError(e.message);
      }
    }
    cargar();
  }, []);

  const value = useMemo(
    () => ({ campeones, version, error, BASE }),
    [campeones, version, error]
  );

  return <CampeonesContext value={value}>{children}</CampeonesContext>;
}