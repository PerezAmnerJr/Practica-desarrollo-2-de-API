import { useState } from 'react'
import './About.css'

interface AboutCard {
  id: number
  title: string
  description: string
  icon: string
}

const aboutCards: AboutCard[] = [
  {
    id: 1,
    title: 'Misión',
    description: 'Proporcionar productos de alta calidad a precios accesibles, garantizando la mejor experiencia de compra para nuestros clientes.',
    icon: '🎯'
  },
  {
    id: 2,
    title: 'Visión',
    description: 'Ser la tienda online líder en el comercio electrónico, reconocida por nuestra excelencia, confiabilidad e innovación.',
    icon: '👁️'
  },
  {
    id: 3,
    title: 'Valores',
    description: 'Integridad, calidad, servicio al cliente y responsabilidad social son los pilares de nuestra empresa.',
    icon: '💎'
  },
  {
    id: 4,
    title: 'Equipo',
    description: 'Un equipo dedicado y apasionado de profesionales comprometidos con tu satisfacción.',
    icon: '👥'
  }
]

export default function About() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null)

  const toggleCard = (id: number) => {
    setExpandedCard(expandedCard === id ? null : id)
  }

  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Acerca de Nosotros</h1>
        <p>Conoce más sobre nuestra empresa y nuestros valores</p>
      </div>

      <div className="cards-grid">
        {aboutCards.map((card) => (
          <div
            key={card.id}
            className={`about-card ${expandedCard === card.id ? 'expanded' : ''}`}
            onClick={() => toggleCard(card.id)}
          >
            <div className="card-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <div className="card-description">
              <p>{card.description}</p>
            </div>
            <button className="expand-btn">
              {expandedCard === card.id ? 'Ocultar' : 'Ver más'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
