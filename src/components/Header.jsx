import { useTheme } from "../hooks/useTheme";
import { useCampeones } from "../hooks/useCampeones";

export default function Header(){
    const {theme, toggleTheme} = useTheme();
    const {campeones} = useCampeones();

    return(
        <header>
            <div>
                <h1>League Of Leguends</h1>

                <h3>Campeones : {campeones.length}</h3>
            </div>
            
            <button onClick={toggleTheme}>
                {theme === "dark" ? "Activar Modo Claro" : "Activar modo Oscuro"}
            </button>
        </header>
    )
}