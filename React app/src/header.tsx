import './header.css';

function Header() {
    return (
        <header className="header-container">
            <a href="#" className="logo">Proxa</a>

            <nav className="nav-links">
                <a href="#" className="nav-link">Home</a>
                <a href="#" className="nav-link">Features</a>
                <a href="#" className="nav-link">About</a>
                <a href="#" className="nav-link">Stats</a>
            </nav>
        </header>
    );
}

export default Header;
