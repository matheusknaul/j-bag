import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid grid">
                    <div className="footer-brand">
                        <div className="logo">JBag</div>
                        <p className="footer-desc">
                            Um lugar seguro para todos os seus JSONs.
                        </p>
                        <p className="copyright">© 2025 JBag. All rights reserved.</p>
                    </div>
                    <div className="footer-links">
                        <h4 className="footer-heading">Product</h4>
                        <a href="#features">Features</a>
                        <a href="#pricing">Pricing</a>
                        <a href="#changelog">Changelog</a>
                        <a href="#docs">Docs</a>
                    </div>
                    <div className="footer-links">
                        <h4 className="footer-heading">Resources</h4>
                        <a href="#api">API Reference</a>
                        <a href="#community">Community</a>
                        <a href="#github">GitHub</a>
                        <a href="#status">Status</a>
                    </div>
                    <div className="footer-links">
                        <h4 className="footer-heading">Legal</h4>
                        <a href="#privacy">Privacy Policy</a>
                        <a href="#terms">Terms of Service</a>
                        <a href="#security">Security</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
