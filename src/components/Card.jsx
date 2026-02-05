function Card({ src, name, onClick }) {
  return (
    <button className="card" onClick={onClick}>
      <img src={src} alt={name} />
    </button>
  )
}

export default Card