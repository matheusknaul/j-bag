import React from 'react';
import { Save, Zap, History, Share2, Code, Search } from 'lucide-react';
import '../styles/Features.css';

const Features = () => {
    const features = [
        {
            icon: <Save size={24} />,
            title: "Save & Organize",
            description: "Mantenha seus JSONs organizados em coleções e pastas fáceis de navegar."
        },
        {
            icon: <Zap size={24} />,
            title: "Mock API Responses",
            description: "Gere endpoints instantâneos para simular respostas de API em segundos."
        },
        {
            icon: <History size={24} />,
            title: "Version History",
            description: "Nunca perca uma alteração. Volte para qualquer versão anterior do seu payload."
        },
        {
            icon: <Share2 size={24} />,
            title: "Share with Links",
            description: "Compartilhe JSONs com seu time através de links públicos ou privados."
        },
        {
            icon: <Code size={24} />,
            title: "JBag API",
            description: "Integre o JBag diretamente no seu fluxo de trabalho via API."
        },
        {
            icon: <Search size={24} />,
            title: "Busca Instantânea",
            description: "Encontre qualquer chave, valor ou arquivo em milissegundos."
        }
    ];

    return (
        <section className="section features-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Tudo o que você precisa</h2>
                    <p className="section-subtitle">Ferramentas poderosas para desenvolvedores modernos.</p>
                </div>
                <div className="grid features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
