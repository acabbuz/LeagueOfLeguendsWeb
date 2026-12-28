# League of Legends Web

Aplicación web en React que muestra el catálogo completo de campeones de
League of Legends, con su imagen, título, tipo y dificultad, usando los
datos oficiales de Data Dragon. Incluye modo claro y oscuro y un contador
de campeones que se actualiza según los filtros aplicados.

## Integrantes

- Adrián Cabeza Buzón: estructura del proyecto, carga de campeones desde
  la API de Data Dragon, tarjetas de campeón, contexto de campeones,
  contexto de tema con modo claro/oscuro y contador de campeones.
- Francisco Ángel: buscador en vivo, filtro por rol y formulario
  para añadir personajes a un equipo. (Pendiente)

## Cómo arrancarla

npm install
npm run dev

## Capturas de pantalla

(Pendientes: pantalla principal en modo oscuro, modo claro y detalle de
las tarjetas.)

## Árbol de componentes

App
├── ThemeProvider
│   └── CampeonesProvider
│       ├── Header (título, contador de campeones y botón de tema)
│       └── main
│           └── Cards (lista de campeones)
│               └── ChampionCard (una tarjeta por campeón, recibe props)

## Contextos

| Contexto | Qué guarda | Qué funciones ofrece | Quién lo usa |
|---|---|---|---|
| ThemeContext | El tema actual, 'dark' o 'light' | toggleTheme | Header |
| CampeonesContext | La lista de campeones, la versión de Data Dragon, el error de carga y la URL base | — (solo lectura) | Header, Cards |

## Requisitos mínimos

- [x] Proyecto Vite + React que arranca con npm install y npm run dev
- [ ] Al menos 8 componentes, cada uno en su archivo (ahora: Header, Cards, ChampionCard)
- [x] Sin restos de la plantilla de Vite (pendiente borrar assets y este README original)
- [x] Componente reutilizable pintado varias veces con props distintas (ChampionCard)
- [x] Listas con map y key estable (id del campeón)
- [ ] Colección principal con al menos 5 elementos y 3 campos, con añadir, eliminar y modificar (pendiente: equipo)
- [x] Valor calculado a partir del estado (contador de campeones)
- [ ] Filtro o buscador sobre la lista (pendiente: compañero)
- [x] El estado nunca se muta
- [ ] Formulario controlado con al menos 3 campos, validación y vaciado al enviar (pendiente)
- [x] Al menos 2 contextos con Context, Provider y hook con error fuera del Provider
- [x] value memoizado con useMemo y funciones con useCallback
- [x] Ningún componente recibe por props algo que ya está en un contexto
- [ ] Mínimo 6 commits por miembro repartidos en varios días

## Ampliaciones

- [ ] Tercer contexto (equipo)
- [ ] useReducer en el Provider de la colección principal
- [ ] Persistencia en localStorage
- [ ] Diseño adaptado a móvil