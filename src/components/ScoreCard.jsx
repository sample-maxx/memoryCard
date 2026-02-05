function ScoreCard({ score }) {
  return (
    <table className='score'>
      <thead>
        <tr>
          <th>Current Score</th>
          <th>{score}</th>
        </tr>
      </thead>
    </table>
  )
}

export default ScoreCard
// function ScoreCard({ score }) {
//   return (
//     <table className='score'>
//       <thead>
//         <tr>
//           <th>Current Score</th>
//           <th>{score}</th>
//         </tr>
//       </thead>
//     </table>
//   )
// }

// export default ScoreCard

// function ScoreCard(){
// return(<table className='score'><tr><th>Current Score</th><th></th></tr></table>)
// }
// export default ScoreCard