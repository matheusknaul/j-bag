import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import '../styles/FAQ.css';

const FAQ = () => {
    const faqs = [
        {
            question: "O JBag é gratuito?",
            answer: "Sim! Temos um plano gratuito generoso que permite armazenar até 50 JSONs e usar recursos básicos de mock."
        },
        {
            question: "Como funciona o mock de API?",
            answer: "Você cria um JSON, clica em 'Mock' e recebe uma URL única. Ao fazer uma requisição GET para essa URL, retornamos exatamente o JSON que você definiu."
        },
        {
            question: "Posso compartilhar meus JSONs?",
            answer: "Sim, você pode gerar links públicos ou convidar membros para o seu time (no plano Teams) para colaborar em tempo real."
        },
        {
            question: "Os dados são seguros?",
            answer: "Absolutamente. Utilizamos criptografia em repouso e em trânsito. Seus dados são seus e nunca os vendemos."
        },
        {
            question: "Posso importar do Postman ou Swagger?",
            answer: "Sim, suportamos importação direta de coleções do Postman e arquivos Swagger/OpenAPI."
        },
        {
            question: "Existe limite de tamanho para os JSONs?",
            answer: "No plano gratuito, o limite é de 5MB por arquivo. Nos planos pagos, o limite aumenta significativamente."
        }
    ];

    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="section faq-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Perguntas Frequentes</h2>
                </div>
                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`} onClick={() => toggleFAQ(index)}>
                            <div className="faq-question flex items-center justify-between">
                                <span>{faq.question}</span>
                                {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </div>
                            {openIndex === index && (
                                <div className="faq-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
