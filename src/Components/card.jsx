import '../Components/card.css'

const Card = ({ place, region, note, image, onFavorite, children }) => {
  return (
    <article className="travel-card">
      <img src={image} alt={`Paisagem de ${place}`} className="travel-image" />
      <div className="travel-card-content">
        <p className="region">{region}</p>
        <h3>{place}</h3>
        <p className="note">{note}</p>
        <div className="card-footer">
          <span className="children-text">{children}</span>
          <button type="button" onClick={() => onFavorite(place)} aria-label={`Favoritar ${place}`}>favoritar</button>
        </div>
      </div>
    </article>
  )
}

export default Card
