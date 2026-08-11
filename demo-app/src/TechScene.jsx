import React, { useState, useEffect } from 'react';
import NeuralBackground from './NeuralBackground.jsx';
import './demo.css';


export default function TechScene() {
  const [activeNode, setActiveNode] = useState(null);
  const [pulseStep, setPulseStep] = useState(0);

  // Auto-pulse animation loop
  useEffect(() => {
    const timer = setInterval(() => {
      setPulseStep((prev) => (prev >= 4 ? 0 : prev + 1));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const handleNodeHover = (node) => {
    setActiveNode(node);
  };

  const handleNodeLeave = () => {
    setActiveNode(null);
  };

  return (
    <div className="tech-scene-container">
      {/* Neural network animated background */}
      <NeuralBackground />
      
      <div className="tech-content">
        {/* Header */}
        <div className="tech-header">
          <span className="tech-eyebrow">TECNOLOGIA E ENGENHARIA</span>
          <h2 className="tech-title">Construído para ser <em className="tech-italic">produto</em>.</h2>
          <p className="tech-subtitle">Uma arquitetura moderna conecta experiência, dados e operação em uma única plataforma.</p>
        </div>

        {/* Interactive Architecture Diagram */}
        <div className="tech-diagram-area">
          <div className={`tech-diagram ${activeNode ? 'has-active' : ''}`}>
            
            {/* SVG Connections */}
            <svg className="tech-connections" viewBox="0 0 800 700" preserveAspectRatio="xMidYMid meet">
              <defs>
                <filter id="cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Base structural lines */}
              <path className={`tech-line ${activeNode === 'mobile' || activeNode === 'react' ? 'line-active' : ''}`} d="M400,60 L400,160" />
              <path className={`tech-line ${activeNode === 'react' || activeNode === 'app' ? 'line-active' : ''}`} d="M400,220 L400,320" />
              <path className={`tech-line ${activeNode === 'app' || activeNode === 'dados' ? 'line-active' : ''}`} d="M400,380 L300,480" />
              <path className={`tech-line ${activeNode === 'app' || activeNode === 'api' ? 'line-active' : ''}`} d="M400,380 L500,480" />
              <path className={`tech-line ${activeNode === 'dados' ? 'line-active' : ''}`} d="M300,540 L400,620" />
              <path className={`tech-line ${activeNode === 'api' ? 'line-active' : ''}`} d="M500,540 L400,620" />

              {/* Pulse Animations (Simulating data flow) */}
              <circle className={`tech-pulse-dot ${pulseStep === 1 ? 'pulsing' : ''}`} cx="400" cy="110" r="5" filter="url(#cyan-glow)" />
              <circle className={`tech-pulse-dot ${pulseStep === 2 ? 'pulsing' : ''}`} cx="400" cy="270" r="5" filter="url(#cyan-glow)" />
              <circle className={`tech-pulse-dot ${pulseStep === 3 ? 'pulsing' : ''}`} cx="350" cy="430" r="5" filter="url(#cyan-glow)" />
              <circle className={`tech-pulse-dot ${pulseStep === 4 ? 'pulsing' : ''}`} cx="350" cy="580" r="5" filter="url(#cyan-glow)" />
            </svg>

            {/* Nodes */}
            <div 
              className={`tech-node node-mobile ${activeNode === 'mobile' ? 'active' : ''}`} 
              style={{ top: '30px', left: '50%' }}
              onMouseEnter={() => handleNodeHover('mobile')}
              onMouseLeave={handleNodeLeave}
            >
              <div className="node-core">PACIENTE</div>
              <div className="node-tooltip">
                <strong>MOBILE</strong>
                <span>Experiência preparada para dispositivos móveis e distribuição digital.</span>
              </div>
            </div>

            <div 
              className={`tech-node node-react ${activeNode === 'react' ? 'active' : ''}`} 
              style={{ top: '190px', left: '50%' }}
              onMouseEnter={() => handleNodeHover('react')}
              onMouseLeave={handleNodeLeave}
            >
              <div className="node-core">INTERFACE</div>
              <div className="node-tooltip">
                <strong>REACT</strong>
                <span>Interfaces, componentes e estados interativos para Paciente e Clínica.</span>
              </div>
            </div>

            <div 
              className={`tech-node node-app ${activeNode === 'app' ? 'active' : ''}`} 
              style={{ top: '350px', left: '50%' }}
              onMouseEnter={() => handleNodeHover('app')}
              onMouseLeave={handleNodeLeave}
            >
              <div className="node-core">PLATAFORMA</div>
              <div className="node-tooltip">
                <strong>APLICAÇÃO</strong>
                <span>Regras, jornadas e comportamento do produto no núcleo central.</span>
              </div>
            </div>

            <div 
              className={`tech-node node-dados ${activeNode === 'dados' ? 'active' : ''}`} 
              style={{ top: '510px', left: '37.5%' }}
              onMouseEnter={() => handleNodeHover('dados')}
              onMouseLeave={handleNodeLeave}
            >
              <div className="node-core">DADOS</div>
              <div className="node-tooltip tooltip-left">
                <strong>PERSISTÊNCIA</strong>
                <span>Armazenamento de jornadas, atividades, conteúdos e comunicação.</span>
              </div>
            </div>

            <div 
              className={`tech-node node-api ${activeNode === 'api' ? 'active' : ''}`} 
              style={{ top: '510px', left: '62.5%' }}
              onMouseEnter={() => handleNodeHover('api')}
              onMouseLeave={handleNodeLeave}
            >
              <div className="node-core">API</div>
              <div className="node-tooltip tooltip-right">
                <strong>COMUNICAÇÃO</strong>
                <span>Integração de serviços entre interfaces e servidor seguro.</span>
              </div>
            </div>
            
            <div 
              className="tech-node node-clinica"
              style={{ top: '650px', left: '50%' }}
            >
              <div className="node-core">CLÍNICA</div>
            </div>

            {/* Helper Text for Pulse */}
            <div className="tech-pulse-legend">
              <div className="pulse-legend-track">
                <span className={pulseStep === 1 ? 'hl' : ''}>CONFIRMAÇÃO</span>
                <span className="arr">→</span>
                <span className={pulseStep === 2 ? 'hl' : ''}>EVENTO</span>
                <span className="arr">→</span>
                <span className={pulseStep === 3 ? 'hl' : ''}>DADO</span>
                <span className="arr">→</span>
                <span className={pulseStep === 4 ? 'hl' : ''}>CLÍNICA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stack Split */}
        <div className="tech-stack-split">
          <div className="stack-card">
            <span className="stack-badge">DEMONSTRAÇÃO ATUAL</span>
            <div className="stack-tags">
              <span>React</span>
              <span>Vite</span>
              <span>JavaScript</span>
              <span>HTML</span>
              <span>CSS Modular</span>
            </div>
            <p className="stack-desc">Experiência e comportamento validados na prática.</p>
          </div>
          
          <div className="stack-arrow">
            <i className="fas fa-arrow-right-long"></i>
          </div>

          <div className="stack-card stack-proposed">
            <span className="stack-badge">ARQUITETURA PROPOSTA PARA PRODUÇÃO</span>
            <div className="stack-tags">
              <span>React</span>
              <span>Next.js</span>
              <span>Node.js</span>
              <span>APIs</span>
              <span>Banco de Dados</span>
            </div>
            <p className="stack-desc">
              Tecnologias consolidadas no desenvolvimento de produtos digitais modernos, com amplo ecossistema, manutenção e capacidade de evolução.
            </p>
          </div>
        </div>

        {/* Mobile Readiness */}
        <div className="tech-mobile-block">
          <div className="tm-header">
            <h3>MOBILE</h3>
            <p>Arquitetura preparada para uma experiência consistente em dispositivos móveis e para os requisitos de distribuição definidos na etapa de produção.</p>
          </div>
          <div className="tm-platforms">
            <div className="tm-platform">
              <i className="fab fa-apple"></i>
              <div className="tm-p-info">
                <h4>APPLE</h4>
                <span>↗ Documentação oficial de desenvolvimento e distribuição</span>
              </div>
            </div>
            <div className="tm-platform">
              <i className="fab fa-android"></i>
              <div className="tm-p-info">
                <h4>ANDROID</h4>
                <span>↗ Documentação oficial de desenvolvimento e publicação</span>
              </div>
            </div>
          </div>
        </div>

        {/* Capabilities Stripe */}
        <div className="tech-caps-stripe">
          <span>COMPONENTIZADO</span>
          <span className="dot">•</span>
          <span>RESPONSIVO</span>
          <span className="dot">•</span>
          <span>MODULAR</span>
          <span className="dot">•</span>
          <span>ESCALÁVEL</span>
          <span className="dot">•</span>
          <span>ESTADOS CONSISTENTES</span>
          <span className="dot">•</span>
          <span>API-READY</span>
          <span className="dot">•</span>
          <span>MOBILE-READY</span>
          <span className="dot">•</span>
          <span>SEGURANÇA POR CAMADAS</span>
        </div>

        {/* Footer closing statement */}
        <div className="tech-closing">
          A interface é o que se vê. <strong>A arquitetura é o que sustenta o produto.</strong>
        </div>
      </div>
    </div>
  );
}
