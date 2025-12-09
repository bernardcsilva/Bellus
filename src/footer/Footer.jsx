import './footer.css'

export default function Footer() {
    return (
        <>
          <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2 className="footer-title">Bellus Chocolateria</h2>
          <p className="footer-text">
            Sabor, elegância e experiências únicas com chocolate premium.
          </p>
        </div>

        <div className="footer-section">
          <h3 className="footer-subtitle">Navegação</h3>
          <ul className="footer-list">
            <li><button>Home</button></li>
            <li><button>Produtos</button></li>
            <li><button>Sobre</button></li>
            <li><button>Contato</button></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-subtitle">Siga a Bellus</h3>
          <div className="footer-social">
            <button>Instagram</button>
            <button>Facebook</button>
            <button>WhatsApp</button>
          </div>
        </div>
      </div>

      <p className="footer-copy">© 2025 Bellus Chocolateria — Todos os direitos reservados.</p>
    </footer>
        </>
    )
}