import ScoreBoard from "../components/ScoreBoard/ScoreBoard";
import CardGrid from "../components/CardGrid/CardGrid";



export default function Game({
  cards, setCards,
  clickedCards, setClickedCards,
  score, setScore,
  highScore, setHighScore,
}) {




function shuffleCards() {  
    const shuffledCards = [...cards];
    setCards(shuffledCards.sort(() => Math.random() -0.5)); //50% chance to get a + or - 
  }

  function handleCardClick(id){
    if(clickedCards.includes(id)){
      alert("loser");
      setHighScore(prevHigh => (score > prevHigh ? score : prevHigh));
      setClickedCards([]);
      setScore(0);
  
    }
    else{
      const newClicked = [...clickedCards,id]
      setClickedCards(newClicked);
      setScore((prev) => prev + 1);
      shuffleCards();
      
      if(newClicked.length===cards.length){
        alert("winner");
        setScore(0);
        shuffleCards();
      }
    }

  }

  return (
    <>
      <ScoreBoard score={score} highScore={highScore} />
      <CardGrid cards={cards} handleCardClick={handleCardClick} />
    </>
  );
}