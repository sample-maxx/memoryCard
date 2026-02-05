Memory Game

This is a simple Memory Game built with React. The objective of the game is to click on Pokémon cards without repeating any cards. The score increases with each unique card clicked, and the game ends if you click a duplicate card. If you manage to click all the cards without duplicating, you win!

Features:

Pokémon Cards: The game is powered by the Pokémon API
, fetching 12 unique Pokémon cards each time.

Score Tracking: Keep track of your score and highscore.

Memory Game Logic: You can't click a card twice!

Game Messages: Dynamic messages are displayed as you play, including a "You lost the game" message on failure and a "You won the game" message on success.

Tech Stack:

React: A JavaScript library for building user interfaces.

Pokémon API: Fetching random Pokémon data to display on cards.

How to Run:
1. Clone the Repository:
git clone git@github.com:sample-maxx/memoryCard.git
cd memory-game

2. Install Dependencies:

Make sure you have npm or yarn installed. Then, run:

npm install

3. Start the Application:

To run the app in development mode:

npm start


This will open the game in your browser at http://localhost:5173
.

Features in Detail:
Game Rules:

You have to click on Pokémon cards, but you cannot click a card twice.

The score increases each time you click a unique card.

If you click the same card twice, you lose the game, and the score resets.

If you manage to click all the cards without repeating, you win the game and the score resets to 0.

Highscore:

The highest score is stored in localStorage to persist it across sessions.

Each time you reach a new highscore, it is updated and saved.

Messages:

Initial messages explaining the game rules are displayed at the start.

Win message: "You won the game" is shown when you click all the cards.

Loss message: "You lost the game" is shown when a duplicate card is clicked.

Components:

Gameboard: The main component of the game. It handles the state of the game (score, clicked cards, etc.) and renders the gameboard and Pokémon cards.

Card: A single Pokémon card that you can click.

ScoreCard: Displays the current score.

Leaderboard: Displays the highest score.

Msgbox: Displays messages about the game status (won, lost, etc.).

Example:
Gameboard Component:

The game fetches Pokémon data and shuffles it.

Each card is clickable, and the score updates based on whether it's a unique card or not.

The game ends when all cards are clicked without duplicates, or when a duplicate is clicked.

const handleCardClick = (id) => {
  if (clickedCards.includes(id)) {
    // Duplicate card clicked → reset score
    setScore(0)
    setClickedCards([])
    setGameStatus('lost');
    Message('You lost the game');
  } else {
    // Unique card clicked → increment score
    const newScore = score + 1;
    setScore(newScore);
    setClickedCards([...clickedCards, id]);

    // Check if the player won the game (score >= 12)
    if (newScore >= 12) {
      setGameStatus('won');
      Message('You won the game');
      setScore(0);  // Reset the score after winning
    }
  }
  setPokemon(shuffleCards(pokemon));
};
