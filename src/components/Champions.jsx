import { useState, useEffect } from "react";
const BASE = "https://ddragon.leagueoflegends.com";

export default function Champions(){
    const [campeones, setCampeones] = useState([]);
    const [version, setVersion] = useState("");
    const [error, setError] = useState("");

 useEffect(() => {
    async function cargar(){
        try{

            const resVersion =  await fetch(`${BASE}/api/versions.json`);
            const [version] = await resVersion.json();

            const res = await fetch(`${BASE}/cdn/${version}/data/es_ES/champion.json`);
            const json = await res.json();

            const lista = Object.values(json.data);

            setCampeones(lista);
            setVersion(version);
        }
        catch (e){
        setError(e.message);
        }
    }

    cargar();
},[])

return (
    <ul>
        {campeones.map((c) => 
                            <li key ={c.id}> 
                                {c.name} 
                                <img src={`${BASE}/cdn/${version}/img/champion/${c.image.full}`} alt="" width={60}/>
                            </li>)}
    </ul>
)
}