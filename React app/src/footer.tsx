import './footer.css';

function Footer() {
    return (
        <footer className="footer-container">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>About Us</h3>
                    <p>
                        We create modern, stylish web applications with a focus on user experience
                        and clean code. Join us in building the future of the web.
                    </p>
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul className="footer-links">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Services</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Connect</h3>
                    <div className="social-icons">
                        <a href="#" className="social-icon">FB</a>
                        <a href="#" className="social-icon">IG</a>
                        <a href="#" className="social-icon">LI</a>
                        <a href="#" className="social-icon">GH</a>
                    </div>
                </div>
            </div>

            <div className="copyright">
                © {new Date().getFullYear()} React Counter. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;  