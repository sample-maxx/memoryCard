function Leaderboard({ highscore }) {
  return (
    <table className='score'>
      <thead>
        <tr>
          <th>High Score</th>
          <th>{highscore}</th>
        </tr>
      </thead>
    </table>
  )
}

export default Leaderboard