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
    note: 'Um lugar tranquilo para descansar.',
    image: imgCard,
  },
  {
    place: 'Serra do Cipó',
    region: 'Minas Gerais',
    note: 'Um lugar bonito para fazer trilhas.',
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
          <p className="label">meu diário</p>
          <h1>Lugares que quero conhecer.</h1>
          <p>Alguns lugares que tenho vontade de visitar.</p>
          <a href="#descobertas">ver lugares ↓</a>
        </div>
      </Banner>

      <section className="discoveries" id="descobertas">
        <div className="section-title">
          <div>
            <p className="label">lugares salvos</p>
            <h2>Minhas escolhas</h2>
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

      <footer className="site-footer">feito por mim em React.</footer>
    </main>
  )
}

export default App
