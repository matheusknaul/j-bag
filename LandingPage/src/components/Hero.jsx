import React from 'react';
import { ArrowRight } from 'lucide-react';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section className="hero section">
            <div className="container grid hero-grid">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Um lugar seguro para todos os seus JSONs.
                    </h1>
                    <p className="hero-subtitle">
                        Armazene, organize e reutilize JSONs para testes de API, mock responses e prototipação — tudo em um só lugar.
                    </p>
                    <div className="hero-actions flex items-center">
                        <button className="btn btn-cta">
                            Start Free
                        </button>
                        <button className="btn btn-outline flex items-center">
                            View Docs <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                        </button>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="json-editor-mockup">
                        <div className="mockup-header flex items-center">
                            <div className="dot red"></div>
                            <div className="dot yellow"></div>
                            <div className="dot green"></div>
                            <span className="filename">response.json</span>
                        </div>
                        <div className="mockup-body">
                            <pre>
                                <code>
                                    {`{
  "status": "success",
  "data": {
    "id": "jb_123456",
    "name": "JBag API",
    "version": "1.0.0",
    "features": [
      "storage",
      "versioning",
      "mocking"
    ]
  }
}`}
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
