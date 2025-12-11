import { useState , useEffect} from 'react';
import Game from "./blocks/Game";
import "./App.css";


export default function App() {
  const [cards, setCards]=useState([]);
  const [clickedCards, setClickedCards]=useState([]);
  const [score, setScore]=useState(0);
  const [highScore, setHighScore]=useState(0);
  
  const baseurl = "https://pokeapi.co/api/v2/pokemon/?limit=15"

  useEffect(() => {
  async function fetchData() {
    try {
      const response = await fetch(`${baseurl}`);

      if (!response.ok) {
        throw new Error("could not fetch");
      }

      const data = await response.json();
      console.log(data);
      setCards(
        data.results.map((pokemon) => {
          const parts = pokemon.url.split("/");
          const id = parts[parts.length-2];
          return {
            id:id,
            name: pokemon.name,
            src: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
          }
          

        })
      )

    } catch (error) {
      console.log(error);
    }
  }

  fetchData();
}, []);

  
    
  return (
    <div>
      <Game 
        cards={cards}
        setCards={setCards}
        clickedCards={clickedCards}
        setClickedCards={setClickedCards}
        score={score}
        setScore={setScore}
        highScore={highScore}
        setHighScore={setHighScore}
      />
    </div>
  ); 
  
}

