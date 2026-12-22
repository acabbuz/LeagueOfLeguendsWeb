import Champions from "./Champions";



export default function Card() {
  const { campeones, version, error, BASE} = Champions();

  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {campeones.map((c) => (
        <article key={c.id}>
          <img
            src={`${BASE}/cdn/${version}/img/champion/${c.image.full}`}
            alt={c.name}
            width={80}
          />
          <h2>{c.name}</h2>
        <h3>{c.title}</h3>
        </article>
      ))}
    </div>
  );
}