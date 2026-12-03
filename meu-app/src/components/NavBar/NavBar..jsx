import './NavBar.css'

function NavBar() {
    return (
        <nav class="navbar">
            <div class="logo">SENAI</div>

            <button class="menu-toggle" aria-label="Abrir menu">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </button>

            <ul class="nav-links">
                <li><a href="#">Ínicio</a></li>
                <li><a href="#">Conteúdo</a></li>
                <li><a href="#">Depoimentos</a></li>
                <li><a href="#">Exemplos</a></li>
                <li><a href="#">Tutorial</a></li>
            </ul>
        </nav>
    )
}

export default NavBar;