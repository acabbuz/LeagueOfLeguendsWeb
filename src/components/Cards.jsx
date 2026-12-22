import Champions from "./Champions";
import "./card.css" ;


export default function Cards() {
  const { campeones, version, error, BASE} = Champions();

  if (error) return <p>Error: {error}</p>;

  return (
    <div className="tarjeta">
      {campeones.map((c) => (
        <article key={c.id}>
          <img
            src={`${BASE}/cdn/${version}/img/champion/${c.image.full}`}
            alt={c.name}
            width={80}
          />

            <h2>{c.name}</h2>
            <h3>{c.title}</h3>
            <h3>Dificultad : {c.info.difficulty}</h3>


        </article>
      ))}
    </div>
  );
}