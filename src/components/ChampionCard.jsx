
export default function ChampionCard({campeon, version ,BASE}){
    
    return(
        <article key={campeon.id}>
            <h2>{campeon.name}</h2>
            
          <img
            src={`${BASE}/cdn/${version}/img/champion/${campeon.image.full}`}
            alt={campeon.name}
            width={80}
          />

            <h3>Tipo : {campeon.tags}</h3>
            <h3>Dificultad : {campeon.info.difficulty}</h3>


        </article>
    )
}