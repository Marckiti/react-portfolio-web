import "./About.css"
import girl from "../../assets/girl.svg"
import github from "../../assets/github-logo.png"

function About() {
  return (
    <section className="about">
        <div className="about__content">   
            <h2 className="about__title">Sobre mi</h2>
            <p className="about__paragraph">Detalle 1</p>
            <p className="about__paragraph">Detalle 2</p>
            <a href="" className="btn btn__light">Mi GitHub
                <img src={github} alt="GitHub Logo" className="github__image"/></a>         
        </div>

        <figure className="about__figure">
            <img src={girl} alt="Chica-code" className="about__picture" />
        </figure>

    </section>
  )
}

export default About
