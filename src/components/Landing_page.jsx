function Landing_page({ setStarted }) {
    return (
        <div id="landing_page">
            <h1>MEMORY GAME</h1>
            <button onClick={() => setStarted(true)}>
                Start
            </button>
            
        </div>)
}
export default Landing_page