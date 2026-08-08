<section id="cena-02" class="scene scene-dark" data-scene="2" style="position: relative; overflow: hidden; border-radius: 40px; margin: var(--space-xl) var(--space-md);">
    <!-- Premium Dark Halos / Névoa -->
    <div class="blob-dark" style="width: 1200px; height: 1200px; background: radial-gradient(circle, rgba(0, 77, 128, 0.15) 0%, transparent 60%);"></div>
    <div class="blob-dark" style="top: 80%; left: 80%; background: radial-gradient(circle, rgba(182, 170, 89, 0.05) 0%, transparent 60%);"></div>
    
    <div class="container scene-content" style="text-align: center; position: relative; z-index: 2;">
        
        <span class="eyebrow animate-on-scroll">
            <i class="fas fa-question-circle"></i> O Desafio
        </span>

        <h2 class="title-primary animate-on-scroll delay-1" style="font-size: clamp(2.5rem, 4vw, 4.5rem); color: white; line-height: 1.1;">
            A consulta terminou. <br>
            <span style="color: rgba(255,255,255,0.4);">O cuidado, não.</span>
        </h2>
        
        <p class="text-body animate-on-scroll delay-2" style="margin: var(--space-xl) auto 0; font-size: clamp(1.25rem, 2vw, 1.5rem); color: rgba(255,255,255,0.7); max-width: 700px;">
            O que acontece entre hoje e o próximo retorno?
        </p>

        <!-- A Jornada Interrompida -->
        <div class="journey-gap animate-on-scroll delay-3" style="position: relative; margin-top: var(--space-2xl); height: 450px; width: 100%; max-width: 1000px; margin-left: auto; margin-right: auto;">
            
            <!-- Pontos extremos (Consulta -> Retorno) -->
            <div class="journey-start" style="position: absolute; top: 50%; left: 0; transform: translateY(-50%); text-align: left; opacity: 0.6; z-index: 3;">
                <div style="width: 12px; height: 12px; border-radius: 50%; background: var(--color-prata-gold); margin-bottom: 12px; box-shadow: 0 0 15px rgba(182, 170, 89, 0.6);"></div>
                <span style="font-family: var(--font-primary); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.15em; color: rgba(255,255,255,0.8); display: block; margin-bottom: 4px;">Hoje</span>
                <span style="font-family: var(--font-editorial); font-size: 1.25rem; font-style: italic; color: white;">A Consulta</span>
            </div>
            
            <div class="journey-end" style="position: absolute; top: 50%; right: 0; transform: translateY(-50%); text-align: right; opacity: 0.6; z-index: 3;">
                <div style="width: 12px; height: 12px; border-radius: 50%; background: var(--color-prata-gold); margin-bottom: 12px; margin-left: auto; box-shadow: 0 0 15px rgba(182, 170, 89, 0.6);"></div>
                <span style="font-family: var(--font-primary); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.15em; color: rgba(255,255,255,0.8); display: block; margin-bottom: 4px;">Em 30 dias</span>
                <span style="font-family: var(--font-editorial); font-size: 1.25rem; font-style: italic; color: white;">O Retorno</span>
            </div>

            <!-- Linha fragmentada central -->
            <div class="journey-line" style="position: absolute; top: 50%; left: 10%; right: 10%; height: 1px; background: repeating-linear-gradient(90deg, rgba(255,255,255,0.15) 0, rgba(255,255,255,0.15) 8px, transparent 8px, transparent 16px); transform: translateY(-50%); z-index: 1;"></div>

            <!-- A Lacuna (Chips com hierarquia de desorganização) -->
            
            <!-- Nível 1: Destaque maior, ruído central -->
            <div class="chip-glass float-element" style="top: 15%; left: 35%; padding: 16px 32px; font-size: 1.1rem; border-color: rgba(255,255,255,0.2); box-shadow: 0 15px 35px rgba(0,0,0,0.5); z-index: 4;">
                <i class="fas fa-comment-dots" style="color: var(--color-prata-gold); margin-right: 8px;"></i> Dúvidas
            </div>
            <div class="chip-glass float-element-slow" style="top: 65%; left: 50%; padding: 16px 32px; font-size: 1.1rem; border-color: rgba(255,255,255,0.2); box-shadow: 0 15px 35px rgba(0,0,0,0.5); z-index: 4;">
                <i class="fas fa-clock" style="color: var(--color-prata-gold); margin-right: 8px;"></i> Horário do colírio
            </div>

            <!-- Nível 2: Destaque médio -->
            <div class="chip-glass float-element-fast" style="top: 30%; left: 60%; opacity: 0.85; z-index: 3;">
                <i class="fas fa-hand-holding-medical" style="margin-right: 8px;"></i> Cuidados
            </div>
            <div class="chip-glass float-element" style="top: 55%; left: 25%; opacity: 0.85; z-index: 3;">
                <i class="fas fa-info-circle" style="margin-right: 8px;"></i> Orientações
            </div>

            <!-- Nível 3: Fragmentos perdidos (menores e menos opacos, sem blur excessivo) -->
            <div class="chip-glass float-element-slow" style="top: 10%; left: 70%; opacity: 0.5; transform: scale(0.85); z-index: 2;">
                <i class="fas fa-brain" style="margin-right: 6px;"></i> Memória
            </div>
            <div class="chip-glass float-element-fast" style="top: 80%; left: 30%; opacity: 0.5; transform: scale(0.85); z-index: 2;">
                <i class="fas fa-file-alt" style="margin-right: 6px;"></i> Papel impresso
            </div>
            <div class="chip-glass float-element" style="top: 25%; left: 18%; opacity: 0.4; transform: scale(0.8); z-index: 2;">
                <i class="fab fa-whatsapp" style="margin-right: 6px;"></i> Mensagens perdidas
            </div>
            <div class="chip-glass float-element-slow" style="top: 75%; left: 75%; opacity: 0.4; transform: scale(0.8); z-index: 2;">
                <i class="fas fa-calendar-alt" style="margin-right: 6px;"></i> Agenda
            </div>
        </div>

    </div>
</section>
