import './Hero.css'

import heroImg from '../../assets/hero-illustration.svg'

function Hero() {
    return (
         <section class="hero">
            <div class="hero-texto">
                <h1>Construa Interfaces. Aprenda na Prática.</h1>
                <p>Explore Conceitos modernos de HTML, CSS e JavaScript
                    com exemplos visuais e interativos.
                </p>
                <a href="https://wa.me/5599999993" class="btn-cta" target="_blank" rel="noopener noreferrer">Começar
                    Agora</a>
            </div>

            <div class="hero-imagem">
                <img src={heroImg} alt="Foto de um Design"/>
            </div>
        </section>
    )
}

export default Hero;