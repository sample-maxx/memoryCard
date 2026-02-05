import { useState, useEffect } from 'react'
import Card from './Card.jsx'
import ScoreCard from './ScoreCard.jsx'
import Leaderboard from './Leaderboard.jsx'
import {Msgbox,Message} from './Msgbox'
function Gameboard() {
  const [pokemon, setPokemon] = useState([])       // Pokémon data
  const [score, setScore] = useState(0)            // Current score
  const [highscore, setHighscore] = useState(0)    // Track high score
  const [clickedCards, setClickedCards] = useState([]) // Track clicked Pokémon
  const [gameStatus, setGameStatus] = useState(""); 
  const [messagesShown, setMessagesShown] = useState(false);
  // Fetch Pokémon data

  useEffect(() => {
    async function fetchPokemon() {
      const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=12')
      const data = await res.json()

      const detailedPokemon = await Promise.all(
        data.results.map(async (p) => {
          const res = await fetch(p.url)
          return res.json()
        })
      )

      setPokemon(detailedPokemon)
    }

    fetchPokemon()
    if (!messagesShown) {
      setMessagesShown(true); // Set flag to prevent re-triggering these messages
    }
  }, [messagesShown])
  // Shuffle function
  const shuffleCards = (arr) => {
    const shuffled = [...arr]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      if (shuffled[i] && shuffled[j]) {
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }
    }
    return shuffled
  }
  // Handle card click
  const handleCardClick = (id) => {
    if (clickedCards.includes(id)) {
      // Duplicate card clicked → reset score
      setScore(0)
      setClickedCards([])
      setGameStatus('lost');
      Message('You lost the game')
    } else {
      // Unique card clicked → increment score
       const newScore = score + 1;
    setScore(newScore);
    setClickedCards([...clickedCards, id]);
      if(newScore>=12){
        setGameStatus('won');
        Message('You won the game');
        setScore(0);
      }
      // Update highscore if the current score exceeds it
      if (score + 1 > highscore) {
        const newHighscore = score + 1
        setHighscore(newHighscore)
        // Persist highscore in localStorage
        localStorage.setItem('highscore', newHighscore)
      }
    }

    // Shuffle cards after every click
    setPokemon(shuffleCards(pokemon))
  }
  return (
    <div id='playArea'>
        <div>
      <ScoreCard score={score} />
      <Leaderboard highscore={highscore} />
        </div>
      <div className="board">
        {pokemon.map((p) => (
          <Card
            key={p.id}
            name={p.name}
            src={p.sprites?.other['dream_world'].front_default || ''}
            onClick={() => handleCardClick(p.id)} // handle clicks for score + shuffle
          />
        ))}
      </div>
      <Msgbox/>
    </div>
  )
}

export default Gameboard