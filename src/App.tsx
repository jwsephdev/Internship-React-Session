import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './components/Header'
import './App.css'

const plants = [
  { id: 'snake-plant', name: 'Snake Plant', species: 'Dracaena trifasciata', group: 'Succulents', emoji: '🪴' },
  { id: 'jade-plant', name: 'Jade Plant', species: 'Crassula ovata', group: 'Succulents', emoji: '🌵' },
  { id: 'aloe-vera', name: 'Aloe Vera', species: 'Aloe vera', group: 'Succulents', emoji: '🌵' },
  { id: 'echeveria', name: 'Echeveria', species: 'Echeveria elegans', group: 'Succulents', emoji: '🌵' },
  { id: 'monstera', name: 'Monstera', species: 'Monstera deliciosa', group: 'Aroids', emoji: '🌿' },
  { id: 'pothos', name: 'Golden Pothos', species: 'Epipremnum aureum', group: 'Aroids', emoji: '🍃' },
  { id: 'heartleaf-philodendron', name: 'Heartleaf Philodendron', species: 'Philodendron hederaceum', group: 'Aroids', emoji: '🌱' },
  { id: 'peace-lily', name: 'Peace Lily', species: 'Spathiphyllum wallisii', group: 'Aroids', emoji: '🌼' },
  { id: 'chinese-evergreen', name: 'Chinese Evergreen', species: 'Aglaonema commutatum', group: 'Aroids', emoji: '🪴' },
  { id: 'boston-fern', name: 'Boston Fern', species: 'Nephrolepis exaltata', group: 'Ferns', emoji: '🌿' },
  { id: 'maidenhair-fern', name: 'Maidenhair Fern', species: 'Adiantum raddianum', group: 'Ferns', emoji: '🍃' },
  { id: 'parlor-palm', name: 'Parlor Palm', species: 'Chamaedorea elegans', group: 'Palms', emoji: '🌴' },
  { id: 'rubber-plant', name: 'Rubber Plant', species: 'Ficus elastica', group: 'Tropical foliage', emoji: '🪴' },
  { id: 'prayer-plant', name: 'Prayer Plant', species: 'Maranta leuconeura', group: 'Tropical foliage', emoji: '🍃' },
  { id: 'bird-of-paradise', name: 'Bird of Paradise', species: 'Strelitzia reginae', group: 'Flowering plants', emoji: '🌺' },
]

function App() {
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState<Record<string, number>>({})
  const location = useLocation()
  const search = query.trim().toLowerCase()
  const filteredPlants = plants.filter((plant) =>
    `${plant.name} ${plant.species} ${plant.group}`.toLowerCase().includes(search),
  )
  const cartPlants = plants.filter((plant) => cart[plant.id])
  const cartCount = Object.values(cart).reduce((total, count) => total + count, 0)

  return (
    <>
      <Header query={query} onQueryChange={setQuery} cartCount={cartCount} />
      <main>
        {location.pathname === '/cart' ? (
          <section className="grid" aria-label="Cart items">
            {cartPlants.length ? (
              cartPlants.map((plant) => (
                <article className="card" key={plant.id}>
                  <span className="card__emoji" aria-hidden="true">{plant.emoji}</span>
                  <div className="card__details">
                    <span className="card__group">{plant.group}</span>
                    <h2>{plant.name}</h2>
                    <p>{plant.species}</p>
                    <p>Quantity: {cart[plant.id]}</p>
                  </div>
                  <button
                    type="button"
                    className="card__button card__remove-button"
                    aria-label={`Remove ${plant.name} from cart`}
                    onClick={() =>
                      setCart((current) => {
                        const next = { ...current }
                        delete next[plant.id]
                        return next
                      })
                    }
                  >
                    Remove
                  </button>
                </article>
              ))
            ) : (
              <p className="grid__empty">Your cart is empty.</p>
            )}
          </section>
        ) : (
          <div className="grid">
            {filteredPlants.length ? (
              filteredPlants.map((plant) => (
                <article key={plant.id} className="card">
                  <span className="card__emoji" aria-hidden="true">{plant.emoji}</span>
                  <div className="card__details">
                    <span className="card__group">{plant.group}</span>
                    <h2>{plant.name}</h2>
                    <p>{plant.species}</p>
                  </div>
                  <button
                    type="button"
                    className="card__button"
                    aria-label={`Add ${plant.name} to cart`}
                    onClick={() =>
                      setCart((current) => ({
                        ...current,
                        [plant.id]: (current[plant.id] ?? 0) + 1,
                      }))
                    }
                  >
                    <span aria-hidden="true">+</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                  </button>
                </article>
              ))
            ) : (
              <p className="grid__empty">No plants match “{query}”.</p>
            )}
          </div>
        )}
      </main>
    </>
  )
}

export default App
