import React, { useState } from 'react';
import { Copy, Play } from 'lucide-react';
import '../styles/Demo.css';

const Demo = () => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="section demo-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Experimente agora</h2>
                    <p className="section-subtitle">Veja como é simples criar e mockar um JSON.</p>
                </div>

                <div className="demo-interface">
                    <div className="demo-toolbar flex items-center justify-between">
                        <div className="endpoint-display flex items-center">
                            <span className="method-badge get">GET</span>
                            <span className="endpoint-url">https://api.jbag.app/v1/demo/users</span>
                        </div>
                        <div className="demo-actions flex items-center">
                            <button className="btn-icon" onClick={handleCopy}>
                                <Copy size={16} />
                                {copied ? "Copied!" : "Copy JSON"}
                            </button>
                            <button className="btn-primary-sm flex items-center">
                                <Play size={16} style={{ marginRight: '6px' }} />
                                Mock this JSON
                            </button>
                        </div>
                    </div>
                    <div className="demo-editor">
                        <pre>
                            {`{
  "users": [
    {
      "id": 1,
      "name": "Matheus Knaul",
      "role": "Developer",
      "active": true
    },
    {
      "id": 2,
      "name": "Antigravity",
      "role": "AI Assistant",
      "active": true
    }
  ],
  "meta": {
    "page": 1,
    "total": 2
  }
}`}
                        </pre>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Demo;
