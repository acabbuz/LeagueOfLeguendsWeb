import {useCampeones} from "../hooks/useCampeones";
import ChampionCard from "./ChampionCard";
import "./card.css" ;


export default function Cards() {
 
  const { campeones, version, error, BASE } = useCampeones();
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="tarjeta">
      {campeones.map((c) => (
        <ChampionCard campeon={c} key={c.id} BASE={BASE} version={version}/>
      ))}
    </div>
  );
}