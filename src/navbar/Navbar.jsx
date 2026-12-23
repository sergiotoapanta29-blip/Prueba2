import './Navbar.css'

const Navbar = () => {
    return (
        <header className='header' id='home'>
            <h1 className="navbar__logo">Portafolio - Web</h1>
            <nav className="navbar__container">
                <ul className='navbar__menu'>
                    <li><a href="#">Home</a></li>
                    <li><a href="#sk">Skills</a></li>
                    <li><a href="#">Proyects</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar