import './Home.css'
import umgLogo from "../assets/umg-logo.png";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <div className="university-logo">
          <img 
             src={umgLogo} alt="Logo Universidad Mariano Gálvez" />
            
          
          <h1 className="university-name">Universidad Mariano Galvez</h1>
        </div>

        <div className="student-info">
          <div className="student-card">
            <h2>Información del Estudiante</h2>
            <div className="info-item">
              <span className="info-label">Nombre:</span>
              <span className="info-value">Amner Alberto Perez Marroquin</span>
            </div>
            <div className="info-item">
              <span className="info-label">Carnet de Estudiante:</span>
              <span className="info-value">1790-22-7230</span>
            </div>
          </div>
        </div>

        <div className="welcome-section">
          <h2>Bienvenido a Nuestra Tienda</h2>
          <p>Explora nuestro catálogo de productos y realiza tus compras.</p>
          <p>Haz clic en <strong>"Compras"</strong> para ver todos nuestros productos disponibles.</p>
        </div>
      </div>
    </div>
  )
}
