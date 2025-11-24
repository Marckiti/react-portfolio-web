import Main from "../main/Main"
import "./Header.css"

function Header() {
  return (
    <header>
      <nav className = "navbar__container">
        <p className="navbar__logo">Marckiti</p>
        <ul className="navbar__menu">
            <li><a href="#">Inicio</a></li>
            <li><a href="#bout">Sobre mi</a></li>
            <li><a href="#portfolio">Proyectos</a></li>
            <li><a href="#expert">Experticia</a></li>
            <li><a href="#contact">Contacto</a></li>
        </ul>
      </nav>
      <Main/>
    </header>
  )
}

export default Header
