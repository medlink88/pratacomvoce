import React from 'react';
import NeuralBackground from './NeuralBackground.jsx';
import './demo.css';


export default function TechScene() {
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
