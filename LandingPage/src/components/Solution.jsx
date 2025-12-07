import React from 'react';
import '../styles/Solution.css';

const Solution = () => {
    return (
        <section className="section solution-section">
            <div className="container grid solution-grid">
                <div className="solution-content">
                    <h2 className="section-title">A Solução</h2>
                    <h3 className="solution-headline">
                        O JBag é o seu cofre de JSONs.
                    </h3>
                    <p className="solution-text">
                        Pronto para salvar, organizar, versionar e mockar qualquer payload com facilidade.
                        Esqueça os arquivos perdidos e o copiar-colar infinito.
                    </p>
                    <ul className="solution-list">
                        <li>Centralize seus payloads</li>
                        <li>Gere URLs de mock instantâneas</li>
                        <li>Controle de versão automático</li>
                    </ul>
                </div>
                <div className="solution-visual">
                    <div className="app-mockup">
                        <div className="app-sidebar">
                            <div className="sidebar-item active">My Collection</div>
                            <div className="sidebar-item">Shared</div>
                            <div className="sidebar-item">Trash</div>
                        </div>
                        <div className="app-main">
                            <div className="app-toolbar">
                                <span className="method-badge get">GET</span>
                                <span className="url-bar">/api/users/123</span>
                                <button className="btn-sm">Send</button>
                            </div>
                            <div className="app-editor">
                                <pre>
                                    {`{
  "user": {
    "name": "Alice",
    "role": "admin"
  }
}`}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Solution;
