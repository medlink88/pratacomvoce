import { useState } from 'react'

// ─── Dados por dia ─────────────────────────────────────────────────────────────

const DAYS = [
  { id: 'day1', label: 'Dia 1' },
  { id: 'day3', label: 'Dia 3' },
  { id: 'day7', label: 'Dia 7' },
  { id: 'return', label: 'Retorno' },
]

const DAY_DATA = {
  day1: {
    status: 'Pós-operatório — Dia 1', dayLabel: 'Dia 1 de 7', dayNumber: 1,
    nextCare: 'Colírio às 08:00', appliedTime: '08:03',
    completedBase: 2, totalTasks: 5,
    adherence: 98, messages: 2,
    clinicStatus: 'Evolução positiva',
    nextAppointment: 'Em 15 dias', nextAppointmentDate: '20 de maio · 10:30',
    contentSeenBase: 1, totalContent: 4, isReturn: false,
  },
  day3: {
    status: 'Pós-operatório — Dia 3', dayLabel: 'Dia 3 de 7', dayNumber: 3,
    nextCare: 'Colírio às 12:00', appliedTime: '12:04',
    completedBase: 3, totalTasks: 5,
    adherence: 95, messages: 1,
    clinicStatus: 'Evolução positiva',
    nextAppointment: 'Em 12 dias', nextAppointmentDate: '20 de maio · 10:30',
    contentSeenBase: 2, totalContent: 4, isReturn: false,
  },
  day7: {
    status: 'Pós-operatório — Dia 7', dayLabel: 'Dia 7 de 7', dayNumber: 7,
    nextCare: 'Colírio às 08:00', appliedTime: '08:01',
    completedBase: 4, totalTasks: 5,
    adherence: 92, messages: 0,
    clinicStatus: 'Boa adesão',
    nextAppointment: 'Em 8 dias', nextAppointmentDate: '20 de maio · 10:30',
    contentSeenBase: 3, totalContent: 4, isReturn: false,
  },
  return: {
    status: 'Resumo da jornada', dayLabel: 'Jornada concluída', dayNumber: 7,
    nextCare: null, appliedTime: null,
    completedBase: 6, totalTasks: 7,
    adherence: 92, messages: 0,
    clinicStatus: 'Pronto para retorno',
    nextAppointment: 'Hoje às 10:30', nextAppointmentDate: 'Hoje · 10:30',
    contentSeenBase: 3, totalContent: 4, isReturn: true,
  },
}

const TASKS_BY_DAY = {
  day1: [
    { id: 1, time: '08:00', label: 'Colírio', type: 'med', done: false, isMedToggle: true },
    { id: 2, time: null,    label: 'Compressa fria', type: 'care', done: true },
    { id: 3, time: '12:00', label: 'Colírio', type: 'med', done: false, isUpcoming: true },
    { id: 4, time: null,    label: 'Evitar coçar os olhos', type: 'care', done: false },
    { id: 5, time: null,    label: 'Usar proteção ao sair', type: 'care', done: false },
  ],
  day3: [
    { id: 1, time: '08:00', label: 'Colírio', type: 'med', done: true },
    { id: 2, time: null,    label: 'Compressa fria', type: 'care', done: true },
    { id: 3, time: '12:00', label: 'Colírio', type: 'med', done: false, isMedToggle: true },
    { id: 4, time: null,    label: 'Evitar coçar os olhos', type: 'care', done: true },
    { id: 5, time: null,    label: 'Usar proteção ao sair', type: 'care', done: false },
  ],
  day7: [
    { id: 1, time: '08:00', label: 'Colírio', type: 'med', done: false, isMedToggle: true },
    { id: 2, time: null,    label: 'Compressa fria', type: 'care', done: true },
    { id: 3, time: null,    label: 'Evitar esforço físico', type: 'care', done: true },
    { id: 4, time: null,    label: 'Usar proteção ao sair', type: 'care', done: true },
    { id: 5, time: '20:00', label: 'Colírio noturno', type: 'med', done: false, isUpcoming: true },
  ],
  return: [],
}

const MEDS_BY_DAY = {
  day1:   [{ time: '08:00', isMedToggle: true }, { time: '14:00', status: 'next' }, { time: '20:00', status: 'scheduled' }],
  day3:   [{ time: '08:00', status: 'done_fixed' }, { time: '12:00', isMedToggle: true }, { time: '20:00', status: 'next' }],
  day7:   [{ time: '08:00', isMedToggle: true }, { time: '20:00', status: 'next' }],
  return: [],
}

const CONTENT_ITEMS = [
  { id: 1, title: 'Aplicação do colírio',       sub: '1 min · Vídeo',          status: 'visto',      isVideo: true  },
  { id: 2, title: 'Cuidados nas primeiras 24h', sub: '2 min · Leitura',         status: 'recomendado', isVideo: false },
  { id: 3, title: 'O que evitar na recuperação',sub: '1 min · Vídeo',           status: 'novo',        isVideo: true  },
  { id: 4, title: 'Preparação para o retorno',  sub: 'Disponível em breve',     status: 'proximo',     isVideo: false },
]

const FAQ_ITEMS = [
  { id: 1, q: 'Posso lavar o rosto normalmente?',      a: 'Evite molhar os olhos nos primeiros dias. Lave o rosto com cuidado, sem deixar água entrar em contato com os olhos operados.' },
  { id: 2, q: 'O que devo evitar nos primeiros dias?', a: 'Evite coçar os olhos, exposição ao sol sem proteção, atividades físicas intensas e ambientes com muita poeira ou fumaça.' },
  { id: 3, q: 'É normal sentir leve ardor?',           a: 'Sim. Leve ardor e sensação de corpo estranho são normais nos primeiros dias. Se o desconforto for intenso, entre em contato com a clínica.' },
  { id: 4, q: 'Quando devo falar com a clínica?',      a: 'Em caso de dor intensa, perda de visão, vermelhidão excessiva ou qualquer sintoma inesperado, entre em contato imediatamente.' },
]

const ORIENTACOES = [
  { period: 'Hoje',          accent: '#004d80', items: ['Pingar o colírio nos horários indicados', 'Evitar tocar ou coçar os olhos'] },
  { period: 'Amanhã',        accent: '#0077a8', items: ['Manter os mesmos cuidados', 'Observar qualquer desconforto incomum'] },
  { period: 'Próximos dias', accent: '#7a8694', items: ['Seguir o plano de medicação', 'Assistir às orientações recomendadas', 'Preparar-se para o retorno'] },
]

function navActive(screen) {
  if (screen === 'cuidados') return 'cuidados'
  if (screen === 'conteudo' || screen === 'video') return 'conteudo'
  if (screen === 'perfil') return 'perfil'
  return 'home'
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [appMode,       setAppMode]       = useState('paciente') // 'paciente' | 'clinica'
  const [selectedDay,   setSelectedDay]   = useState('day1')
  
  // Estado de navegação do Paciente
  const [screen,        setScreen]        = useState('home')
  const [cuidadosTab,   setCuidadosTab]   = useState('hoje')
  const [conteudoTab,   setConteudoTab]   = useState('videos')
  const [faqOpen,       setFaqOpen]       = useState(null)

  // Estado de ações (compartilhado)
  const [medDone,       setMedDone]       = useState(false)
  const [videoWatched,  setVideoWatched]  = useState(false)

  const day    = DAY_DATA[selectedDay]
  const tasks  = TASKS_BY_DAY[selectedDay] || []
  const meds   = MEDS_BY_DAY[selectedDay]  || []

  // Computed
  const completedCount  = tasks.filter(t => t.isMedToggle ? (t.done || medDone) : t.done).length
  const pendingCount    = tasks.length - completedCount
  const contentSeen     = day.contentSeenBase + (videoWatched ? 1 : 0)
  const completedClinic = day.completedBase + (medDone ? 1 : 0)

  // Ações recentes
  const recentActivity = [
    medDone    && { time: day.appliedTime || 'Agora', label: 'Colírio confirmado' },
    videoWatched && { time: '10:40', label: 'Vídeo concluído' },
    { time: '08:12', label: 'Orientação visualizada' },
    { time: '08:00', label: 'App aberto' },
  ].filter(Boolean)

  function go(s, opts = {}) {
    setScreen(s)
    if (opts.cuidadosTab) setCuidadosTab(opts.cuidadosTab)
    if (opts.conteudoTab) setConteudoTab(opts.conteudoTab)
  }
  function goBack() { setScreen('home') }

  function changeDay(id) {
    setSelectedDay(id); setMedDone(false); setVideoWatched(false)
    setScreen('home'); setFaqOpen(null)
  }

  const p = { day, selectedDay, medDone, setMedDone, videoWatched, setVideoWatched, faqOpen, setFaqOpen, go, goBack, tasks, meds, completedCount, pendingCount, contentSeen, cuidadosTab, setCuidadosTab, conteudoTab, setConteudoTab, recentActivity, completedClinic }

  function renderPhoneContent() {
    if (day.isReturn) return <ReturnScreen day={day} completedCount={completedCount} contentSeen={contentSeen} />
    switch (screen) {
      case 'cuidados': return <CuidadosScreen {...p} />
      case 'conteudo': return <ConteudoScreen {...p} />
      case 'perfil':   return <PerfilScreen   {...p} />
      case 'video':    return <VideoScreen    {...p} />
      case 'consulta': return <ConsultaScreen {...p} />
      case 'faq':      return <FAQScreen      {...p} />
      default:         return <HomeScreen     {...p} />
    }
  }

  return (
    <section className="d-section">
      <div className="d-bg-blob d-bg-blob-1" />
      <div className="d-bg-blob d-bg-blob-2" />
      <div className="d-inner">

        {/* ── Seletor de Modo ──────────────────────────── */}
        <div className="d-mode-selector-wrap">
          <div className="d-mode-selector">
            <button className={`d-mode-btn ${appMode === 'paciente' ? 'active' : ''}`} onClick={() => setAppMode('paciente')}>
              <IcProfile size={15} /> Paciente
            </button>
            <button className={`d-mode-btn ${appMode === 'clinica' ? 'active' : ''}`} onClick={() => setAppMode('clinica')}>
              <IcClinic size={15} /> Clínica
            </button>
          </div>
        </div>

        <div className="d-frame-outer">
          <div className={`d-frame-inner mode-${appMode}`}>

            {/* ==============================================================
                MODO PACIENTE 
                ============================================================== */}
            <div className="d-view-patient">
              <div className="d-frame">
                {/* ── Esquerda: chips ──────────────────────────── */}
                <aside className="d-left">
                  {[
                    { id:'ori', Icon: IcDoc,      label:'Orientação',  sub:'No momento certo',      action:() => go('conteudo',{conteudoTab:'orientacoes'}) },
                    { id:'med', Icon: IcDrop,     label:'Medicação',   sub:'Lembretes e registro',  action:() => go('cuidados',{cuidadosTab:'medicacao'}) },
                    { id:'con', Icon: IcPlay,     label:'Conteúdo',    sub:'Vídeos e materiais',    action:() => go('conteudo',{conteudoTab:'videos'}) },
                    { id:'ret', Icon: IcCalendar, label:'Retorno',     sub:'Acompanhamento contínuo', action:() => go('consulta') },
                  ].map(c => (
                    <button key={c.id} className="d-chip" onClick={c.action}>
                      <div className="d-chip-icon"><c.Icon color="#004d80" size={16} /></div>
                      <div className="d-chip-text">
                        <span className="d-chip-title">{c.label}</span>
                        <span className="d-chip-sub">{c.sub}</span>
                      </div>
                      <span className="d-chip-arrow">···</span>
                    </button>
                  ))}
                </aside>

                {/* ── Centro: telefone ─────────────────────────── */}
                <main className="d-center">
                  <div className="d-phone">
                    <div className="d-phone-notch" />
                    <div className="d-phone-screen">
                      <div className="app-wrap">
                        {renderPhoneContent()}
                        {!day.isReturn && (
                          <BottomNav active={navActive(screen)} onNav={s => go(s)} />
                        )}
                      </div>
                    </div>
                  </div>
                </main>

                {/* ── Direita: painel ──────────────────────────── */}
                <aside className="d-right">
                  <div className="d-day-selector">
                    {DAYS.map(d => (
                      <button key={d.id} className={`d-day-btn${selectedDay===d.id?' active':''}`} onClick={() => changeDay(d.id)}>
                        {d.label}
                      </button>
                    ))}
                  </div>

                  {!day.isReturn && (
                    <div className="d-indicators">
                      <div className="d-indicator d-indicator-tasks">
                        <IcTasksList /><span>{pendingCount} {pendingCount===1?'tarefa pendente':'tarefas pendentes'}</span>
                      </div>
                      <div className="d-indicator d-indicator-content">
                        <IcPlay /><span>{contentSeen}/{day.totalContent} conteúdos vistos</span>
                      </div>
                    </div>
                  )}

                  <div className="d-clinic-card">
                    <div className="d-clinic-top">
                      <span className="d-clinic-heading">Visão da clínica</span>
                      <span className="d-clinic-badge">Em andamento</span>
                    </div>
                    <div className="d-clinic-patient">
                      <div className="d-avatar d-avatar-lg">MH</div>
                      <div>
                        <div className="d-clinic-name">Maria Helena S.</div>
                        <div className="d-clinic-status">{day.status}</div>
                        <div className="d-clinic-evo">↗ {day.clinicStatus}</div>
                      </div>
                    </div>
                    {medDone && <div className="d-clinic-confirm">✓ Colírio confirmado agora</div>}
                    <div className="d-clinic-stats">
                      <div className="d-clinic-stat"><span className="d-stat-val">{completedClinic}/{day.totalTasks}</span><span className="d-stat-label">Tarefas concluídas</span></div>
                      <div className="d-clinic-stat"><span className="d-stat-val">{day.adherence}%</span><span className="d-stat-label">Adesão</span></div>
                      <div className="d-clinic-stat"><span className="d-stat-val">{day.messages}</span><span className="d-stat-label">Mensagens</span></div>
                    </div>
                    <button className="d-clinic-link" onClick={() => setAppMode('clinica')}>Ver painel completo →</button>
                  </div>
                </aside>
              </div>
            </div>

            {/* ==============================================================
                MODO CLÍNICA 
                ============================================================== */}
            <div className="d-view-clinic">
              <div className="d-dash">
                
                {/* Header Clínica */}
                <header className="d-dash-header">
                  <div className="d-dash-brand">
                    <span className="d-dash-title">Painel de acompanhamento</span>
                    <span className="d-dash-sub">Visão das jornadas em andamento</span>
                  </div>
                  <div className="d-dash-tools">
                    <div className="d-dash-search">
                      <IcSearch size={14} color="#7a8694" />
                      <input type="text" placeholder="Buscar paciente" readOnly />
                    </div>
                    <button className="d-dash-filter">Todos ∨</button>
                  </div>
                </header>

                <div className="d-dash-body">
                  
                  {/* Sidebar Pacientes */}
                  <aside className="d-dash-sidebar">
                    <div className="d-dash-sb-top">
                      <span className="d-dash-sb-title">Pacientes em acompanhamento</span>
                      <span className="d-dash-sb-badge">12</span>
                    </div>

                    <div className="d-dash-plist">
                      <div className="d-dash-pcard active">
                        <div className="d-avatar d-avatar-sm">MH</div>
                        <div className="d-dash-pinfo">
                          <div className="d-dash-pname">Maria Helena S.</div>
                          <div className="d-dash-psub">{day.status}</div>
                          <div className="d-dash-pstatus st-ok"><span className="dot dot-ok"/> Em dia</div>
                        </div>
                      </div>
                      
                      <div className="d-dash-pcard">
                        <div className="d-avatar d-avatar-sm" style={{background:'#7a8694'}}>JF</div>
                        <div className="d-dash-pinfo">
                          <div className="d-dash-pname">João Ferreira</div>
                          <div className="d-dash-psub">Pós-operatório • Dia 3</div>
                          <div className="d-dash-pstatus st-warn"><span className="dot dot-warn"/> 1 cuidado pendente</div>
                        </div>
                      </div>

                      <div className="d-dash-pcard">
                        <div className="d-avatar d-avatar-sm" style={{background:'#7a8694'}}>AP</div>
                        <div className="d-dash-pinfo">
                          <div className="d-dash-pname">Ana Paula</div>
                          <div className="d-dash-psub">Tratamento • Dia 7</div>
                          <div className="d-dash-pstatus st-ok"><span className="dot dot-ok"/> Boa adesão</div>
                        </div>
                      </div>

                      <div className="d-dash-pcard">
                        <div className="d-avatar d-avatar-sm" style={{background:'#7a8694'}}>CA</div>
                        <div className="d-dash-pinfo">
                          <div className="d-dash-pname">Carlos Alberto</div>
                          <div className="d-dash-psub">Pós-operatório • Dia 2</div>
                          <div className="d-dash-pstatus st-info"><span className="dot dot-info"/> Conteúdo pendente</div>
                        </div>
                      </div>
                    </div>
                  </aside>

                  {/* Painel Principal */}
                  <main className="d-dash-main">
                    
                    {/* Hero Paciente */}
                    <div className="d-dash-hero">
                      <div className="d-dash-hero-info">
                        <div className="d-avatar d-avatar-lg">MH</div>
                        <div>
                          <div className="d-dash-hero-name">Maria Helena S.</div>
                          <div className="d-dash-hero-sub">{day.status}</div>
                          <div className="d-dash-hero-meta">
                            <span className="dot dot-ok"/> Em acompanhamento <span className="meta-sep">•</span> Última atividade há poucos minutos
                          </div>
                        </div>
                      </div>
                      <div className="d-dash-minis">
                        <div className="d-dash-mini"><span className="m-val">{completedClinic}/{day.totalTasks}</span><span className="m-lbl">Cuidados</span></div>
                        <div className="d-dash-mini"><span className="m-val">{day.adherence}%</span><span className="m-lbl">Adesão</span></div>
                        <div className="d-dash-mini"><span className="m-val">{contentSeen}/{day.totalContent}</span><span className="m-lbl">Conteúdos</span></div>
                        <div className="d-dash-mini"><span className="m-val">{day.messages}</span><span className="m-lbl">Mensagens</span></div>
                      </div>
                    </div>

                    {/* Grid de Cards */}
                    <div className="d-dash-grid">
                      
                      {/* Timeline Planejada (Jornada de Hoje) */}
                      <div className="c-card c-span-row">
                        <div className="c-card-header">Jornada de hoje</div>
                        <div className="c-timeline">
                          <div className={`c-tl-item ${medDone?'done':'pending'}`}>
                            <div className="c-tl-dot">{medDone && <IcCheck size={10} />}</div>
                            <div className="c-tl-content">
                              <span className="c-tl-time">08:00</span>
                              <span className="c-tl-title">Colírio aplicado</span>
                              <span className="c-tl-desc">{medDone ? `Confirmado às ${day.appliedTime||'08:03'}` : 'Programado'}</span>
                            </div>
                          </div>
                          <div className="c-tl-item done">
                            <div className="c-tl-dot"><IcCheck size={10}/></div>
                            <div className="c-tl-content">
                              <span className="c-tl-time">08:12</span>
                              <span className="c-tl-title">Orientação visualizada</span>
                            </div>
                          </div>
                          <div className={`c-tl-item ${videoWatched?'done':'pending'}`}>
                            <div className="c-tl-dot">{videoWatched && <IcCheck size={10} />}</div>
                            <div className="c-tl-content">
                              <span className="c-tl-time">10:40</span>
                              <span className="c-tl-title">{videoWatched ? 'Vídeo assistido' : 'Vídeo recomendado'}</span>
                              <span className="c-tl-desc">Como aplicar o colírio corretamente</span>
                            </div>
                          </div>
                          <div className="c-tl-item upcoming">
                            <div className="c-tl-dot" />
                            <div className="c-tl-content">
                              <span className="c-tl-time">14:00</span>
                              <span className="c-tl-title">Próximo colírio</span>
                              <span className="c-tl-desc">Programado</span>
                            </div>
                          </div>
                          <div className="c-tl-item pending">
                            <div className="c-tl-dot" />
                            <div className="c-tl-content">
                              <span className="c-tl-time">20:00</span>
                              <span className="c-tl-title">Colírio</span>
                              <span className="c-tl-desc">Programado</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="c-card-col">
                        
                        {/* Atenção Necessária */}
                        <div className="c-card">
                          <div className="c-card-header">Atenção necessária</div>
                          <div className="c-alert-box ok">
                            <span className="dot dot-ok"/>
                            <div>
                              <div className="c-alert-title">Nenhuma pendência operacional</div>
                              <div className="c-alert-desc">Adesão à jornada está dentro do esperado.</div>
                            </div>
                          </div>
                        </div>

                        {/* Atividades Recentes */}
                        <div className="c-card">
                          <div className="c-card-header">Atividades recentes</div>
                          <div className="c-recent">
                            {recentActivity.map((act, i) => (
                              <div key={i} className="c-recent-item">
                                <span className="c-recent-time">{act.time}</span>
                                <span className="c-recent-label">✓ {act.label}</span>
                              </div>
                            ))}
                            <div className="c-recent-item">
                              <span className="c-recent-time">14:00</span>
                              <span className="c-recent-label pend">○ Próximo cuidado programado</span>
                            </div>
                          </div>
                        </div>

                        {/* Evolução */}
                        <div className="c-card">
                          <div className="c-card-header">Evolução da jornada</div>
                          <div className="c-evo-chart">
                            <div className="c-evo-bar filled"><span className="c-evo-day">D1</span></div>
                            <div className="c-evo-bar empty"><span className="c-evo-day">D2</span></div>
                            <div className="c-evo-bar empty"><span className="c-evo-day">D3</span></div>
                            <div className="c-evo-bar empty"><span className="c-evo-day">D4</span></div>
                            <div className="c-evo-bar empty"><span className="c-evo-day">D5</span></div>
                            <div className="c-evo-bar empty"><span className="c-evo-day">D6</span></div>
                            <div className="c-evo-bar empty"><span className="c-evo-day">D7</span></div>
                          </div>
                          <div className="c-evo-stats">
                            <div className="c-evo-stat"><span>Cuidados</span> {completedClinic}/{day.totalTasks}</div>
                            <div className="c-evo-stat"><span>Conteúdo</span> {contentSeen}/{day.totalContent}</div>
                          </div>
                        </div>
                      </div>

                      <div className="c-card-col">
                        {/* Cuidados de Hoje */}
                        <div className="c-card">
                          <div className="c-card-header flex-header">
                            Cuidados de hoje
                            <span className="c-filter-sm">Todos ∨</span>
                          </div>
                          <div className="c-care-list">
                            <div className="c-care-item done"><IcCheck size={12}/> Colírio — 08:00</div>
                            <div className="c-care-item done"><IcCheck size={12}/> Compressa fria</div>
                            <div className={`c-care-item ${medDone?'done':'next'}`}>{medDone?<IcCheck size={12}/>:'○'} Colírio — 12:00</div>
                            <div className="c-care-item pend">○ Colírio — 14:00</div>
                            <div className="c-care-item pend">○ Proteção ao sair</div>
                          </div>
                        </div>

                        {/* Conteúdos Enviados */}
                        <div className="c-card">
                          <div className="c-card-header">Conteúdos enviados</div>
                          <div className="c-content-list">
                            <div className={`c-content-item ${videoWatched?'done':'pend'}`}>
                              <div className="c-citem-icon">{videoWatched ? <IcCheck size={12}/> : '○'}</div>
                              <div>
                                <div className="c-citem-title">Como aplicar o colírio corretamente</div>
                                <div className="c-citem-desc">{videoWatched ? 'Visualizado às 10:40' : 'Ainda não visualizado'}</div>
                              </div>
                            </div>
                            <div className="c-content-item done">
                              <div className="c-citem-icon"><IcCheck size={12}/></div>
                              <div>
                                <div className="c-citem-title">Cuidados nas primeiras 24h</div>
                                <div className="c-citem-desc">Visualizado</div>
                              </div>
                            </div>
                            <div className="c-content-item pend">
                              <div className="c-citem-icon">○</div>
                              <div>
                                <div className="c-citem-title">O que evitar na recuperação</div>
                                <div className="c-citem-desc">Ainda não visualizado</div>
                              </div>
                            </div>
                            <div className="c-content-item sched">
                              <div className="c-citem-icon">○</div>
                              <div>
                                <div className="c-citem-title">Preparação para o retorno</div>
                                <div className="c-citem-desc">Programado</div>
                              </div>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  </main>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Componentes de navegação do App Paciente ──────────────────────────────────

function BottomNav({ active, onNav }) {
  const items = [
    { id:'home',     label:'Início',   Icon: IcHome },
    { id:'cuidados', label:'Cuidados', Icon: IcSteth },
    { id:'conteudo', label:'Conteúdo', Icon: IcDoc },
    { id:'perfil',   label:'Perfil',   Icon: IcProfile },
  ]
  return (
    <nav className="app-bottom-nav">
      {items.map(item => (
        <button key={item.id} className={`app-nav-item${active===item.id?' active':''}`} onClick={() => onNav(item.id)}>
          <item.Icon size={16} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

function AppBar({ onBack, title, rightSlot }) {
  return (
    <div className="app-topbar">
      {onBack
        ? <>
            <button className="app-back-btn" onClick={onBack}><IcChevLeft /><span>Voltar</span></button>
            <span className="app-topbar-title">{title}</span>
            <div style={{width:56}} />
          </>
        : <>
            <span className="app-brand">Prata com Você</span>
            {rightSlot || <button className="app-bell-btn"><IcBell /></button>}
          </>
      }
    </div>
  )
}

// ─── TELA HOME PACIENTE ────────────────────────────────────────────────────────

function HomeScreen({ day, medDone, setMedDone, go, completedCount, pendingCount, contentSeen }) {
  const progress = completedCount / day.totalTasks
  return (
    <>
      <AppBar />
      <div className="app-scroll">
        <div className="app-greeting">
          <div className="d-avatar d-avatar-sm">MH</div>
          <div>
            <div className="app-greeting-name">Olá, Maria Helena</div>
            <div className="app-greeting-sub">{day.status}</div>
          </div>
        </div>

        {day.nextCare && (
          <div className="app-care-card">
            <div className="app-care-header">
              <span className="app-care-label">Próximo cuidado</span>
              <span className="app-care-today">Hoje</span>
            </div>
            <div className="app-care-main">{day.nextCare}</div>
            <div className="app-care-note">Mantenha sua recuperação no caminho certo.</div>
            {medDone
              ? <div className="app-care-done"><IcCheck /><span>Aplicado às {day.appliedTime||'08:03'}</span><span className="app-care-done-note">Cuidado registrado</span></div>
              : <button className="app-care-btn" onClick={() => setMedDone(true)}><IcCheck /> Já apliquei</button>
            }
          </div>
        )}

        <div className="app-day-progress">
          <div className="app-day-progress-label">
            <span>{completedCount} de {day.totalTasks} cuidados concluídos</span>
            <span className="app-day-progress-pct">{Math.round(progress*100)}%</span>
          </div>
          <div className="app-progress-bar"><div className="app-progress-fill" style={{width:`${progress*100}%`}} /></div>
        </div>

        <div className="app-modules">
          <button className="app-module" onClick={() => go('cuidados')}>
            <div className="app-module-icon-wrap mod-blue"><IcSteth size={15} /></div>
            <span className="app-mod-title">Cuidados de hoje</span>
            <span className="app-mod-sub">{pendingCount} pendentes</span>
            <div className="app-mod-dots"><span/><span/><span/></div>
          </button>
          <button className="app-module" onClick={() => go('video')}>
            <div className="app-module-icon-wrap mod-teal"><IcPlay size={15} /></div>
            <span className="app-mod-title">Vídeo orientativo</span>
            <span className="app-mod-sub app-mod-badge">▶ 1 min</span>
          </button>
          <button className="app-module" onClick={() => go('consulta')}>
            <div className="app-module-icon-wrap mod-slate"><IcCalendar size={15} /></div>
            <span className="app-mod-title">Próxima consulta</span>
            <span className="app-mod-sub">{day.nextAppointment}</span>
          </button>
          <button className="app-module" onClick={() => go('faq')}>
            <div className="app-module-icon-wrap mod-grey"><IcFaq size={15} /></div>
            <span className="app-mod-title">Dúvidas frequentes</span>
            <span className="app-mod-sub">4 perguntas</span>
          </button>
        </div>
      </div>
    </>
  )
}

// ─── TELA CUIDADOS PACIENTE ────────────────────────────────────────────────────

function CuidadosScreen({ day, tasks, meds, medDone, setMedDone, completedCount, cuidadosTab, setCuidadosTab }) {
  const progress = completedCount / day.totalTasks
  return (
    <>
      <AppBar />
      <div className="app-scroll">
        <div className="app-inner-tabs">
          <button className={`app-inner-tab${cuidadosTab==='hoje'?' active':''}`} onClick={() => setCuidadosTab('hoje')}>Hoje</button>
          <button className={`app-inner-tab${cuidadosTab==='medicacao'?' active':''}`} onClick={() => setCuidadosTab('medicacao')}>Medicação</button>
        </div>

        {cuidadosTab === 'hoje' ? (
          <>
            <div className="app-section-header">
              <span className="app-section-title">Cuidados de hoje</span>
              <span className="app-section-badge">{completedCount}/{day.totalTasks}</span>
            </div>
            <div style={{padding:'0 12px 8px'}}><div className="app-progress-bar"><div className="app-progress-fill" style={{width:`${progress*100}%`}} /></div></div>
            <div className="app-task-list">
              {tasks.map(task => {
                const isDone = task.isMedToggle ? (task.done || medDone) : task.done
                const status = isDone ? 'done' : task.isUpcoming ? 'upcoming' : 'pending'
                return (
                  <div key={task.id} className={`app-task app-task-${status}`}>
                    <div className={`app-task-check ${isDone?'checked':''}`}>{isDone && <IcCheck />}</div>
                    <div className="app-task-body">
                      {task.time && <span className="app-task-time">{task.time}</span>}
                      <span className="app-task-label">{task.label}</span>
                    </div>
                    <div className={`app-task-status-dot dot-${status}`} />
                    {task.isMedToggle && !isDone && (
                      <button className="app-task-action" onClick={() => setMedDone(true)}>Aplicar</button>
                    )}
                  </div>
                )
              })}
            </div>
          </>
        ) : (
          <>
            <div className="app-section-header"><span className="app-section-title">Medicação</span></div>
            <div className="app-med-summary">
              <div className="app-med-stat"><span className="app-med-val">{medDone?2:1}/3</span><span className="app-med-lbl">doses de hoje</span></div>
              <div className="app-med-divider" />
              <div className="app-med-stat"><span className="app-med-val">{medDone?67:33}%</span><span className="app-med-lbl">adesão do dia</span></div>
            </div>
            <div className="app-med-timeline">
              {meds.map((m, i) => {
                const isDone = m.status === 'done_fixed' || (m.isMedToggle && medDone)
                const isNext = m.status === 'next' && !isDone
                const status = isDone ? 'done' : isNext ? 'next' : 'scheduled'
                return (
                  <div key={i} className={`app-med-item app-med-${status}`}>
                    <div className="app-med-dot-col">
                      <div className={`app-med-dot dot-${status}`}>{isDone && <IcCheck />}</div>
                      {i < meds.length-1 && <div className="app-med-line" />}
                    </div>
                    <div className="app-med-info">
                      <span className="app-med-time">{m.time}</span>
                      <span className="app-med-name">Colírio <IcDrop size={10} /></span>
                    </div>
                    <span className={`app-med-badge badge-${status}`}>{isDone ? 'Aplicado' : isNext ? 'Próximo' : 'Programado'}</span>
                    {m.isMedToggle && !medDone && <button className="app-task-action" onClick={() => setMedDone(true)}>Aplicar</button>}
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </>
  )
}

// ─── TELA CONTEÚDO PACIENTE ────────────────────────────────────────────────────

function ConteudoScreen({ contentSeen, day, videoWatched, go, conteudoTab, setConteudoTab }) {
  const statusColors = { visto:'#007a8c', recomendado:'#004d80', novo:'#0077a8', proximo:'#b0b8c2' }
  const statusLabels = { visto:'Visto', recomendado:'Recomendado', novo:'Novo', proximo:'Em breve' }
  const items = CONTENT_ITEMS.map(c => c.id === 1 ? { ...c, status: videoWatched ? 'visto' : c.status } : c)

  return (
    <>
      <AppBar />
      <div className="app-scroll">
        <div className="app-inner-tabs">
          <button className={`app-inner-tab${conteudoTab==='videos'?' active':''}`} onClick={() => setConteudoTab('videos')}>Vídeos e Materiais</button>
          <button className={`app-inner-tab${conteudoTab==='orientacoes'?' active':''}`} onClick={() => setConteudoTab('orientacoes')}>Orientações</button>
        </div>

        {conteudoTab === 'videos' ? (
          <>
            <div className="app-section-header">
              <span className="app-section-title">Conteúdos recomendados</span>
              <span className="app-section-badge">{contentSeen}/{day.totalContent} vistos</span>
            </div>
            <div style={{padding:'0 12px 6px'}}><div className="app-progress-bar"><div className="app-progress-fill" style={{width:`${(contentSeen/day.totalContent)*100}%`}} /></div></div>
            <div className="app-content-list">
              {items.map(item => (
                <button key={item.id} className={`app-content-card ${item.status==='proximo'?'disabled':''}`} onClick={() => item.isVideo && item.status !== 'proximo' && go('video')}>
                  <div className={`app-content-icon-wrap cw-${item.status}`}>{item.isVideo ? <IcPlay size={14} /> : <IcDoc size={14} />}</div>
                  <div className="app-content-body"><span className="app-content-title">{item.title}</span><span className="app-content-sub">{item.sub}</span></div>
                  <span className="app-content-status-badge" style={{color: statusColors[item.status]}}>{statusLabels[item.status]}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="app-section-header"><span className="app-section-title">Orientações da sua jornada</span></div>
            <div className="app-orientacoes">
              {ORIENTACOES.map((bloco, bi) => (
                <div key={bi} className="app-orientacao-bloco">
                  <div className="app-orientacao-period" style={{color: bloco.accent}}><span className="app-orientacao-dot" style={{background: bloco.accent}} />{bloco.period}</div>
                  <div className="app-orientacao-items">
                    {bloco.items.map((item, ii) => <div key={ii} className="app-orientacao-item"><IcChevRight size={10} color={bloco.accent} /><span>{item}</span></div>)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}

// ─── TELA PERFIL PACIENTE ──────────────────────────────────────────────────────

function PerfilScreen({ day, completedCount, contentSeen, medDone, videoWatched, recentActivity }) {
  const progress = day.dayNumber / 7
  return (
    <>
      <AppBar />
      <div className="app-scroll">
        <div className="app-profile-hero">
          <div className="d-avatar d-avatar-xl">MH</div>
          <div className="app-profile-name">Maria Helena</div>
          <div className="app-profile-status">{day.status}</div>
          <div className="app-profile-day-badge">{day.dayLabel}</div>
        </div>
        <div style={{padding:'0 12px 4px'}}>
          <div className="app-day-progress-label"><span style={{fontSize:'0.58rem',color:'#7a8694'}}>Progresso da jornada</span><span className="app-day-progress-pct">{day.dayNumber}/7 dias</span></div>
          <div className="app-progress-bar large"><div className="app-progress-fill" style={{width:`${progress*100}%`}} /></div>
        </div>
        <div className="app-profile-stats">
          <div className="app-profile-stat"><span className="app-pstat-val">{completedCount}</span><span className="app-pstat-lbl">Cuidados concluídos</span></div>
          <div className="app-profile-stat"><span className="app-pstat-val">{contentSeen}</span><span className="app-pstat-lbl">Conteúdos vistos</span></div>
          <div className="app-profile-stat"><span className="app-pstat-val">{day.adherence}%</span><span className="app-pstat-lbl">Adesão</span></div>
        </div>
        <div style={{padding:'0 12px 10px'}}>
          <div className="app-profile-appt">
            <IcCalendar size={14} color="#004d80" />
            <div>
              <div style={{fontSize:'0.62rem',fontWeight:600,color:'#1a2634'}}>Próxima consulta</div>
              <div style={{fontSize:'0.65rem',color:'#004d80',fontWeight:700,marginTop:1}}>{day.nextAppointmentDate}</div>
            </div>
          </div>
        </div>
        <div className="app-section-header"><span className="app-section-title">Atividades recentes</span></div>
        <div className="app-recent-list">
          {recentActivity.map((act, i) => <div key={i} className="app-recent-item"><span className="app-recent-time">{act.time}</span><span className="app-recent-label">{act.label}</span></div>)}
        </div>
      </div>
    </>
  )
}

// ─── TELA VÍDEO PACIENTE ──────────────────────────────────────────────────────

function VideoScreen({ goBack, videoWatched, setVideoWatched }) {
  return (
    <>
      <AppBar onBack={goBack} title="Vídeo orientativo" />
      <div className="app-scroll">
        <div style={{padding:'10px 12px 0'}}>
          <div className="app-video-badges"><span className="app-video-badge">▶ 1 min</span><span className="app-video-badge">Orientação da equipe</span></div>
          <div className="app-video-title">Como aplicar o colírio corretamente</div>
          <div className="app-video-sub">Veja em poucos segundos a forma correta de aplicar o colírio sem encostar o frasco nos olhos.</div>
        </div>
        <div className="app-video-player"><video controls playsInline style={{ width:'100%', height:'100%', display:'block', objectFit:'cover' }} src="./video.mp4" /></div>
        <div style={{padding:'10px 12px 0'}}>
          <div className="app-video-tips-title">O que lembrar</div>
          <div className="app-video-tips">
            {['1 gota é suficiente','Evite encostar o frasco nos olhos','Feche suavemente após aplicar'].map((tip,i) => (
              <div key={i} className="app-video-tip"><span className="app-video-tip-num">{i+1}</span><span>{tip}</span></div>
            ))}
          </div>
        </div>
        <div style={{padding:'10px 12px 12px'}}>
          {videoWatched
            ? <div className="app-care-done"><IcCheck /><span>Conteúdo visualizado</span></div>
            : <button className="app-care-btn" onClick={() => setVideoWatched(true)}><IcCheck /> Marcar como assistido</button>
          }
        </div>
      </div>
    </>
  )
}

// ─── TELA CONSULTA PACIENTE ───────────────────────────────────────────────────

function ConsultaScreen({ day, goBack, completedCount, contentSeen }) {
  return (
    <>
      <AppBar onBack={goBack} title="Próxima consulta" />
      <div className="app-scroll">
        <div style={{padding:'12px 12px 0'}}>
          <div className="app-appt-card">
            <div className="app-appt-icon"><IcCalendar size={20} color="#004d80" /></div>
            <div className="app-appt-date">20 de maio · 10:30</div>
            <div className="app-appt-place">Prata Oftalmologia</div>
            <div className="app-appt-countdown">{day.nextAppointment}</div>
          </div>
          <div className="app-section-header" style={{paddingTop:12}}><span className="app-section-title">Antes do retorno</span></div>
          <div className="app-appt-stats">
            <div className="app-appt-stat"><span className="app-appt-val">{completedCount}/{day.totalTasks}</span><span className="app-appt-lbl">Cuidados feitos</span></div>
            <div className="app-appt-stat"><span className="app-appt-val">{day.adherence}%</span><span className="app-appt-lbl">Adesão</span></div>
            <div className="app-appt-stat"><span className="app-appt-val">{contentSeen}</span><span className="app-appt-lbl">Conteúdos vistos</span></div>
          </div>
          <div className="app-section-header" style={{paddingTop:4}}><span className="app-section-title">Prepare-se para o retorno</span></div>
          {['Continue os colírios até o dia', 'Anote qualquer dúvida', 'Chegue 15 min antes'].map((item,i) => <div key={i} className="app-prep-item"><IcChevRight size={10} color="#004d80" /><span>{item}</span></div>)}
        </div>
      </div>
    </>
  )
}

// ─── TELA FAQ PACIENTE ────────────────────────────────────────────────────────

function FAQScreen({ goBack, faqOpen, setFaqOpen }) {
  return (
    <>
      <AppBar onBack={goBack} title="Dúvidas frequentes" />
      <div className="app-scroll">
        <div style={{padding:'10px 12px'}}>
          {FAQ_ITEMS.map(item => (
            <div key={item.id} className="app-faq-item">
              <button className={`app-faq-q ${faqOpen===item.id?'open':''}`} onClick={() => setFaqOpen(faqOpen===item.id ? null : item.id)}>
                <span>{item.q}</span><span className="app-faq-chevron">{faqOpen===item.id ? '∧' : '∨'}</span>
              </button>
              {faqOpen===item.id && <div className="app-faq-a">{item.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

// ─── TELA RETORNO PACIENTE ────────────────────────────────────────────────────

function ReturnScreen({ day, completedCount, contentSeen }) {
  const pct = Math.round((completedCount / day.totalTasks) * 100)
  return (
    <div className="app-screen-return">
      <AppBar />
      <div className="app-scroll">
        <div style={{padding:'16px 14px'}}>
          <div className="app-return-title">Sua jornada até aqui</div>
          <div className="app-return-stats">
            <div className="app-return-stat"><span className="app-return-val">{completedCount}/7</span><span className="app-return-label">Dias acompanhados</span></div>
            <div className="app-return-stat"><span className="app-return-val">{day.adherence}%</span><span className="app-return-label">Adesão</span></div>
            <div className="app-return-stat"><span className="app-return-val">{contentSeen}</span><span className="app-return-label">Conteúdos vistos</span></div>
          </div>
          <div className="app-return-appointment">
            <IcCalendar color="#004d80" />
            <div>
              <div style={{fontSize:'0.65rem',fontWeight:600,color:'#1a2634'}}>Próxima consulta</div>
              <div style={{fontSize:'0.65rem',fontWeight:700,color:'#004d80',marginTop:1}}>{day.nextAppointmentDate}</div>
            </div>
          </div>
          <div className="app-return-progress">
            <div className="app-return-progress-label"><span>Progresso da jornada</span><span>{pct}%</span></div>
            <div className="app-return-progress-bar"><div className="app-return-progress-fill" style={{width:`${pct}%`}} /></div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Ícones SVG ───────────────────────────────────────────────────────────────

const svgProps = (size=16, color='currentColor') => ({
  width:size, height:size, viewBox:'0 0 24 24',
  fill:'none', stroke:color, strokeWidth:2,
  strokeLinecap:'round', strokeLinejoin:'round'
})

function IcPhone({size=14}) { return <svg {...svgProps(size)}><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/></svg> }
function IcBell({size=15}) { return <svg {...svgProps(size)}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg> }
function IcCheck({size=13}) { return <svg {...svgProps(size)}><polyline points="20 6 9 17 4 12"/></svg> }
function IcHome({size=16}) { return <svg {...svgProps(size)}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> }
function IcSteth({size=16}) { return <svg {...svgProps(size)}><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg> }
function IcPlay({size=16,color='currentColor'}) { return <svg {...svgProps(size,color)}><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill={color} stroke="none"/></svg> }
function IcCalendar({size=16,color='currentColor'}) { return <svg {...svgProps(size,color)}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> }
function IcFaq({size=16}) { return <svg {...svgProps(size)}><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="3"/></svg> }
function IcProfile({size=16}) { return <svg {...svgProps(size)}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> }
function IcDoc({size=16,color='currentColor'}) { return <svg {...svgProps(size,color)}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg> }
function IcDrop({size=16,color='currentColor'}) { return <svg {...svgProps(size,color)}><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg> }
function IcTasksList({size=16}) { return <svg {...svgProps(size)}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6" strokeWidth="3"/><line x1="3" y1="12" x2="3.01" y2="12" strokeWidth="3"/><line x1="3" y1="18" x2="3.01" y2="18" strokeWidth="3"/></svg> }
function IcChevLeft({size=14}) { return <svg {...svgProps(size)}><polyline points="15 18 9 12 15 6"/></svg> }
function IcChevRight({size=10,color='currentColor'}) { return <svg {...svgProps(size,color)}><polyline points="9 18 15 12 9 6"/></svg> }
function IcClinic({size=15}) { return <svg {...svgProps(size)}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg> }
function IcSearch({size=14,color='currentColor'}) { return <svg {...svgProps(size,color)}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> }
