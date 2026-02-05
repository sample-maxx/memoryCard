import { useState } from 'react'
import Gameboard from './components/GameBoard'
import Landing_page from './components/Landing_page'
function App() {
  const [started, setStarted] = useState(false);
  return (
    <section className='app'>
      {!started && (
        <Landing_page setStarted={setStarted} />
      )}

      {started && (
          <Gameboard />
      )
      }
    </section>
  )
}
export default App