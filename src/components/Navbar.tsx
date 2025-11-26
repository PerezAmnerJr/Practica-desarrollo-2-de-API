import './Navbar.css'

interface NavbarProps {
  currentPage: 'home' | 'about' | 'products'
  onNavigate: (page: 'home' | 'about' | 'products') => void
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-text">🏪 Store</span>
        </div>
        <div className="navbar-menu">
          <button
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            Inicio
          </button>
          <button
            className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
            onClick={() => onNavigate('about')}
          >
            Acerca de
          </button>
          <button
            className={`nav-link ${currentPage === 'products' ? 'active' : ''}`}
            onClick={() => onNavigate('products')}
          >
            Compras
          </button>
        </div>
      </div>
    </nav>
  )
}
