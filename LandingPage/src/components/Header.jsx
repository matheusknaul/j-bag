import React from 'react';
import '../styles/Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="container flex items-center justify-between">
                <div className="logo">
                    JBag
                </div>
                <nav className="nav">
                    <a href="#docs" className="nav-link">Docs</a>
                    <a href="#pricing" className="nav-link">Pricing</a>
                    <a href="#login" className="nav-link">Log In</a>
                    <a href="#signup" className="btn btn-primary">Sign Up</a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
