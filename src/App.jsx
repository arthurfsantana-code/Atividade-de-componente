import { useState } from 'react'
import Card from './Components/Card.jsx'
import Banner from './Components/Banner.jsx'
import './App.css'

import imgCard from './assets/img-card.jpg'
import imgCardTwo from './assets/img-card-2.jpg'

const discoveries = [
  {
    place: 'Praia do Sono',
    region: 'Rio de Janeiro',
    note: 'Um lugar para desacelerar, ouvir o mar e deixar o celular quieto.',
    image: imgCard,
  },
  {
    place: 'Serra do Cipó',
    region: 'Minas Gerais',
    note: 'Trilhas, água gelada e aquela sensação boa de ter saído da rotina.',
    image: imgCardTwo,
  },
]

function App() {
  const [favorite, setFavorite] = useState('')

  return (
    <main className="travel-page">
      <header className="site-header">
        <p className="logo">caderno de fora</p>
        <span>pequenas descobertas</span>
      </header>

      <Banner>
        <div className="hero-content">
          <p className="label">diário de viagem</p>
          <h1>Um lugar novo muda o jeito de olhar o dia.</h1>
          <p>Uma coleção de destinos que eu gostaria de conhecer e de histórias que cabem na mochila.</p>
          <a href="#descobertas">ver descobertas ↓</a>
        </div>
      </Banner>

      <section className="discoveries" id="descobertas">
        <div className="section-title">
          <div>
            <p className="label">anotações recentes</p>
            <h2>Para onde vamos?</h2>
          </div>
          <span>{discoveries.length} lugares salvos</span>
        </div>

        <div className="card-list">
          {discoveries.map((discovery) => (
            <Card
              key={discovery.place}
              place={discovery.place}
              region={discovery.region}
              note={discovery.note}
              image={discovery.image}
              onFavorite={setFavorite}
            >
              <span>ler anotação</span>
            </Card>
          ))}
        </div>

        <p className="favorite-message" aria-live="polite">
          {favorite ? `${favorite} entrou na sua lista de favoritos.` : 'Escolha um lugar para guardar uma vontade.'}
        </p>
      </section>

      <footer className="site-footer">feito com curiosidade e vontade de conhecer o mundo.</footer>
    </main>
  )
}

export default App
