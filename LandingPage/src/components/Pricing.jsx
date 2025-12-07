import React from 'react';
import { Check } from 'lucide-react';
import '../styles/Pricing.css';

const Pricing = () => {
    const plans = [
        {
            name: "Free",
            price: "$0",
            description: "Para desenvolvedores individuais e hobbyists.",
            features: [
                "Até 50 JSONs",
                "1GB de armazenamento",
                "Mock API básico",
                "Histórico de 7 dias"
            ],
            cta: "Start Free",
            highlight: false
        },
        {
            name: "Pro",
            price: "$12",
            period: "/mês",
            description: "Para profissionais que precisam de mais poder.",
            features: [
                "JSONs ilimitados",
                "10GB de armazenamento",
                "Mock API avançado",
                "Histórico ilimitado",
                "Domínios personalizados"
            ],
            cta: "Get Pro",
            highlight: true
        },
        {
            name: "Teams",
            price: "$49",
            period: "/mês",
            description: "Para times colaborarem com eficiência.",
            features: [
                "Tudo do Pro",
                "5 membros incluídos",
                "Controle de acesso (RBAC)",
                "SSO & Audit Logs",
                "Suporte prioritário"
            ],
            cta: "Contact Sales",
            highlight: false
        }
    ];

    return (
        <section className="section pricing-section" id="pricing">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Planos simples e transparentes</h2>
                    <p className="section-subtitle">Comece grátis e escale conforme sua necessidade.</p>
                </div>
                <div className="grid pricing-grid">
                    {plans.map((plan, index) => (
                        <div key={index} className={`pricing-card ${plan.highlight ? 'highlight' : ''}`}>
                            <div className="plan-header">
                                <h3 className="plan-name">{plan.name}</h3>
                                <div className="plan-price">
                                    <span className="amount">{plan.price}</span>
                                    {plan.period && <span className="period">{plan.period}</span>}
                                </div>
                                <p className="plan-description">{plan.description}</p>
                            </div>
                            <ul className="plan-features">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="feature-item">
                                        <Check size={16} className="check-icon" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <div className="plan-footer">
                                <button className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'} full-width`}>
                                    {plan.cta}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
