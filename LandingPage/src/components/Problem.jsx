import React from 'react';
import { Copy, MessageSquare, Repeat, GitBranch } from 'lucide-react';
import '../styles/Problem.css';

const Problem = () => {
    const problems = [
        {
            icon: <Copy size={24} />,
            title: "Fragmentação",
            description: "JSONs espalhados em blocos de notas, chats e arquivos locais difíceis de encontrar."
        },
        {
            icon: <MessageSquare size={24} />,
            title: "Desorganização",
            description: "Perda de tempo procurando aquele payload específico que funcionou ontem."
        },
        {
            icon: <Repeat size={24} />,
            title: "Retrabalho",
            description: "Recriar mocks e payloads manualmente toda vez que precisa testar uma API."
        },
        {
            icon: <GitBranch size={24} />,
            title: "Sem Histórico",
            description: "Dificuldade em versionar e acompanhar mudanças em estruturas de dados."
        }
    ];

    return (
        <section className="section problem-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">O Problema</h2>
                    <p className="section-subtitle">Gerenciar JSONs não deveria ser uma bagunça.</p>
                </div>
                <div className="grid problem-grid">
                    {problems.map((item, index) => (
                        <div key={index} className="problem-card">
                            <div className="icon-wrapper">{item.icon}</div>
                            <h3 className="card-title">{item.title}</h3>
                            <p className="card-description">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Problem;
