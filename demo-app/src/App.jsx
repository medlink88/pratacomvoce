import { useState } from 'react'

// ─── ESTADO INICIAL DA JORNADA ─────────────────────────────────────────────────
// Todos os dados são fictícios e demonstrativos.

const JOURNEY = {
  patientName: 'Maria Helena',
  patientInitials: 'MH',
  condition: 'Pós-operatório oftalmológico',
  currentDay: 3,
  totalDays: 7,
  nextReturn: { date: '20 mai', time: '10:30' },
}

// Medicações do Dia 3 (8 aplicações demonstrativas)
const MEDICATIONS_DAY3 = [
  { id: 'm1', time: '08:00', name: 'Colírio anti-inflamatório', status: 'done', completedAt: '08:02' },
  { id: 'm2', time: '10:00', name: 'Colírio anti-inflamatório', status: 'done', completedAt: '10:04' },
  { id: 'm3', time: '12:00', name: 'Colírio antibiótico',       status: 'next', completedAt: null },
  { id: 'm4', time: '14:00', name: 'Colírio anti-inflamatório', status: 'scheduled', completedAt: null },
  { id: 'm5', time: '16:00', name: 'Colírio anti-inflamatório', status: 'scheduled', completedAt: null },
  { id: 'm6', time: '18:00', name: 'Colírio antibiótico',       status: 'scheduled', completedAt: null },
  { id: 'm7', time: '20:00', name: 'Colírio anti-inflamatório', status: 'scheduled', completedAt: null },
  { id: 'm8', time: '22:00', name: 'Colírio anti-inflamatório', status: 'scheduled', completedAt: null },
]

// Cuidados gerais do Dia 3
const CARE_TASKS_DAY3 = [
  { id: 'c1', label: 'Compressa conforme orientação', done: true },
  { id: 'c2', label: 'Proteção ao sair de casa', done: true },
  { id: 'c3', label: 'Evitar coçar os olhos', done: false },
  { id: 'c4', label: 'Seguir cuidados orientados pela equipe', done: false },
]

// Conteúdo da jornada (distribuído por dias)
const INITIAL_CONTENT = [
  { id: 'ct1', day: 'DIA 1', title: 'Como aplicar o colírio corretamente', type: 'Vídeo · 1 min', status: 'visualizado', isVideo: true, completedAt: '08:30' },
  { id: 'ct2', day: 'DIA 2', title: 'Cuidados nas primeiras 48h', type: 'Leitura · 2 min', status: 'visualizado', isVideo: false, completedAt: '14:20' },
  { id: 'ct3', day: 'DIA 3', title: 'O que observar durante a recuperação', type: 'Vídeo · 1 min', status: 'recomendado', isVideo: true, completedAt: null },
  { id: 'ct4', day: 'ANTES DO RETORNO', title: 'Como se preparar para a próxima consulta', type: 'Leitura · 3 min', status: 'programado', isVideo: false, completedAt: null },
]

const FAQ_ITEMS = [
  { id: 1, q: 'Posso lavar o rosto normalmente?',      a: 'Evite molhar os olhos nos primeiros dias. Lave o rosto com cuidado, sem deixar água entrar em contato com os olhos operados.' },
  { id: 2, q: 'O que devo evitar nos primeiros dias?', a: 'Evite coçar os olhos, exposição ao sol sem proteção, atividades físicas intensas e ambientes com muita poeira ou fumaça.' },
  { id: 3, q: 'É normal sentir leve ardor?',           a: 'Sim. Leve ardor e sensação de corpo estranho são normais nos primeiros dias. Se o desconforto for intenso, entre em contato com a clínica.' },
  { id: 4, q: 'Quando devo falar com a clínica?',      a: 'Em caso de dor intensa, perda de visão, vermelhidão excessiva ou qualquer sintoma inesperado, entre em contato imediatamente.' },
]

// Adesão registrada por dia (fictícia)
const ADHERENCE_BY_DAY = [
  { d: 'D1', pct: 100 },
  { d: 'D2', pct: 88 },
  { d: 'D3', pct: null }, // será computada ao vivo
  { d: 'D4', pct: null },
  { d: 'D5', pct: null },
  { d: 'D6', pct: null },
  { d: 'D7', pct: null },
]

// Pacientes fictícios da clínica (além de Maria Helena)
const OTHER_CLINIC_PATIENTS = [
  { id: 'p2', initials: 'JF', name: 'João Ferreira',   condition: 'Pós-operatório · Dia 3', statusKey: 'warn',  statusLabel: '2 aplicações sem confirmação' },
  { id: 'p3', initials: 'AP', name: 'Ana Paula',        condition: 'Tratamento · Dia 7',    statusKey: 'msg',   statusLabel: 'Mensagem aguardando resposta' },
  { id: 'p4', initials: 'CA', name: 'Carlos Alberto',   condition: 'Pós-operatório · Dia 2', statusKey: 'info',  statusLabel: 'Orientação ainda não visualizada' },
]

const DAYS_SELECTOR = [
  { id: 'day1', label: 'Dia 1' },
  { id: 'day3', label: 'Dia 3' },
  { id: 'day7', label: 'Dia 7' },
  { id: 'return', label: 'Retorno' },
]

// ─── App Principal ─────────────────────────────────────────────────────────────

export default function App() {
  const [appMode,      setAppMode]      = useState('paciente')
  const [selectedDay,  setSelectedDay]  = useState('day3')
  const [screen,       setScreen]       = useState('home')
  const [cuidadosTab,  setCuidadosTab]  = useState('medicacoes')
  const [conteudoTab,  setConteudoTab]  = useState('jornada')
  const [faqOpen,      setFaqOpen]      = useState(null)
  const [clinicFilter, setClinicFilter] = useState('todos')

  // Estado compartilhado de ações
  const [medications,  setMedications]  = useState(MEDICATIONS_DAY3)
  const [careTasks,    setCareTasks]    = useState(CARE_TASKS_DAY3)
  const [contentItems, setContentItems] = useState(INITIAL_CONTENT)
  const [messages,     setMessages]     = useState([])
  const [msgTopic,     setMsgTopic]     = useState('Medicação')
  const [msgText,      setMsgText]      = useState('')
  const [msgSent,      setMsgSent]      = useState(false)
  const [showMsgScreen, setShowMsgScreen] = useState(false)

  // Computed
  const completedMeds   = medications.filter(m => m.status === 'done').length
  const totalMeds       = medications.length
  const nextMed         = medications.find(m => m.status === 'next')
  const medPct          = Math.round((completedMeds / totalMeds) * 100)
  const completedCare   = careTasks.filter(t => t.done).length
  const visualizedContent = contentItems.filter(c => c.status === 'visualizado').length
  const totalContent    = contentItems.length
  const pendingMessages = messages.filter(m => !m.answered).length

  // Marcar medicação como concluída
  function confirmMed(id) {
    const now = new Date()
    const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`
    setMedications(prev => {
      const idx = prev.findIndex(m => m.id === id)
      const next = [...prev]
      next[idx] = { ...next[idx], status: 'done', completedAt: timeStr }
      // avança o próximo para 'next'
      const nextPending = next.find((m, i) => i > idx && m.status === 'scheduled')
      if (nextPending) {
        const ni = next.findIndex(m => m.id === nextPending.id)
        next[ni] = { ...next[ni], status: 'next' }
      }
      return next
    })
  }

  // Marcar conteúdo como visualizado (vídeo do Dia 3)
  function markContentDone(id) {
    const now = new Date()
    const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`
    setContentItems(prev => prev.map(c => c.id === id ? { ...c, status: 'visualizado', completedAt: timeStr } : c))
  }

  // Enviar mensagem
  function sendMessage() {
    if (!msgText.trim()) return
    const now = new Date()
    const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`
    setMessages(prev => [...prev, { id: Date.now(), topic: msgTopic, text: msgText, time: timeStr, answered: false }])
    setMsgText('')
    setMsgSent(true)
    setTimeout(() => setMsgSent(false), 3000)
  }

  // Trocar dia (reseta para day3 como base, mas ajusta dados)
  function changeDay(id) {
    setSelectedDay(id)
    setScreen('home')
    setFaqOpen(null)
    setShowMsgScreen(false)
    if (id !== 'day3') {
      // Outros dias: resetar ações do dia corrente mas preservar estado geral
      if (id === 'day1') {
        setMedications(MEDICATIONS_DAY3.map((m,i) => i < 2 ? {...m, status:'done'} : i === 2 ? {...m, status:'next'} : {...m, status:'scheduled'}))
      } else if (id === 'day7') {
        setMedications(MEDICATIONS_DAY3.map((m,i) => i < 6 ? {...m, status:'done'} : {...m, status:'scheduled'}))
      }
    } else {
      setMedications(MEDICATIONS_DAY3)
    }
  }

  function go(s, opts={}) {
    setScreen(s)
    if (opts.cuidadosTab) setCuidadosTab(opts.cuidadosTab)
    if (opts.conteudoTab) setConteudoTab(opts.conteudoTab)
  }

  const isReturn = selectedDay === 'return'
  const dayLabel = selectedDay === 'day1' ? 'Pós-operatório — Dia 1' : selectedDay === 'day3' ? 'Pós-operatório — Dia 3' : selectedDay === 'day7' ? 'Pós-operatório — Dia 7' : 'Resumo da jornada'

  // Feed de atividades (derivado do estado)
  const recentActivities = [
    ...messages.map(m => ({ time: m.time, label: `Mensagem enviada à equipe (${m.topic})`, type: 'msg' })),
    ...contentItems.filter(c => c.status === 'visualizado' && c.completedAt && c.day !== 'DIA 1' && c.day !== 'DIA 2').map(c => ({ time: c.completedAt, label: `Visualizado: ${c.title}`, type: 'content' })),
    ...medications.filter(m => m.status === 'done' && m.completedAt).map(m => ({ time: m.completedAt, label: `Aplicação confirmada — ${m.name}`, type: 'med' })),
    { time: '08:00', label: 'Jornada iniciada no app', type: 'system' },
  ].sort((a,b) => b.time.localeCompare(a.time)).slice(0,6)

  const shared = {
    dayLabel, selectedDay, isReturn, journey: JOURNEY,
    medications, careTasks, contentItems, messages, recentActivities,
    completedMeds, totalMeds, nextMed, medPct,
    completedCare, visualizedContent, totalContent, pendingMessages,
    confirmMed, markContentDone,
    msgTopic, setMsgTopic, msgText, setMsgText, msgSent, sendMessage,
    showMsgScreen, setShowMsgScreen,
    screen, go, goBack: () => { setScreen('home'); setShowMsgScreen(false) },
    cuidadosTab, setCuidadosTab, conteudoTab, setConteudoTab,
    faqOpen, setFaqOpen,
  }

  function renderPhone() {
    if (isReturn) return <ReturnScreen {...shared} />
    if (showMsgScreen) return <MessageScreen {...shared} />
    switch (screen) {
      case 'cuidados': return <CuidadosScreen {...shared} />
      case 'conteudo': return <ConteudoScreen {...shared} />
      case 'video':    return <VideoScreen {...shared} />
      case 'perfil':   return <PerfilScreen {...shared} />
      case 'faq':      return <FAQScreen {...shared} />
      default:         return <HomeScreen {...shared} />
    }
  }

  return (
    <section className="d-section">
      <div className="d-bg-blob d-bg-blob-1" />
      <div className="d-bg-blob d-bg-blob-2" />
      <div className="d-inner">

        {/* Seletor de Modo */}
        <div className="d-mode-selector-wrap">
          <div className="d-mode-selector">
            <button className={`d-mode-btn ${appMode==='paciente'?'active':''}`} onClick={() => setAppMode('paciente')}>
              <IcProfile size={15} /> Paciente
            </button>
            <button className={`d-mode-btn ${appMode==='clinica'?'active':''}`} onClick={() => setAppMode('clinica')}>
              <IcClinic size={15} /> Clínica
            </button>
          </div>
        </div>

        <div className="d-frame-outer">
          <div className={`d-frame-inner mode-${appMode}`}>

            {/* ===== MODO PACIENTE ===== */}
            <div className="d-view-patient">
              <div className="d-frame">

                {/* Esquerda: chips contextuais */}
                <aside className="d-left">
                  {[
                    { id:'home', Icon: IcHome,     label:'Início',       sub:'Próximo cuidado',      action:() => { go('home'); setShowMsgScreen(false) } },
                    { id:'med',  Icon: IcDrop,     label:'Medicações',   sub:'Horários do dia',      action:() => go('cuidados',{cuidadosTab:'medicacoes'}) },
                    { id:'vid',  Icon: IcPlay,     label:'Conteúdo',     sub:'Vídeos e materiais',   action:() => go('conteudo',{conteudoTab:'jornada'}) },
                    { id:'msg',  Icon: IcMsg,      label:'Falar com a equipe', sub: pendingMessages > 0 ? `${pendingMessages} enviada` : 'Enviar dúvida', action:() => setShowMsgScreen(true) },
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

                  {/* Seletor de dia */}
                  <div className="d-day-selector" style={{marginTop: 16}}>
                    {DAYS_SELECTOR.map(d => (
                      <button key={d.id} className={`d-day-btn${selectedDay===d.id?' active':''}`} onClick={() => changeDay(d.id)}>
                        {d.label}
                      </button>
                    ))}
                  </div>
                </aside>

                {/* Centro: telefone */}
                <main className="d-center">
                  <div className="d-phone">
                    <div className="d-phone-notch" />
                    <div className="d-phone-screen">
                      <div className="app-wrap">
                        {renderPhone()}
                        {!isReturn && !showMsgScreen && (
                          <BottomNav active={screen === 'video' ? 'conteudo' : screen} onNav={s => { go(s); setShowMsgScreen(false) }} />
                        )}
                      </div>
                    </div>
                  </div>
                </main>

                {/* Direita: mini-painel clínica */}
                <aside className="d-right">
                  {!isReturn && (
                    <div className="d-indicators">
                      <div className="d-indicator d-indicator-tasks">
                        <IcDrop size={12} color="#007a8c" />
                        <span>{completedMeds}/{totalMeds} aplicações confirmadas</span>
                      </div>
                      <div className="d-indicator d-indicator-content">
                        <IcPlay size={12} color="#004d80" />
                        <span>{visualizedContent}/{totalContent} conteúdos vistos</span>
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
                        <div className="d-clinic-status">{dayLabel}</div>
                        <div className="d-clinic-evo">
                          <span className="dot dot-ok" /> Em acompanhamento
                        </div>
                      </div>
                    </div>

                    <div className="d-clinic-stats">
                      <div className="d-clinic-stat">
                        <span className="d-stat-val">{completedMeds}/{totalMeds}</span>
                        <span className="d-stat-label">Aplicações confirmadas</span>
                      </div>
                      <div className="d-clinic-stat">
                        <span className="d-stat-val">{medPct}%</span>
                        <span className="d-stat-label">Adesão registrada</span>
                      </div>
                      <div className="d-clinic-stat">
                        <span className="d-stat-val">{pendingMessages}</span>
                        <span className="d-stat-label">Mensagens</span>
                      </div>
                    </div>

                    {messages.length > 0 && (
                      <div className="d-clinic-confirm" style={{background:'rgba(0,122,140,0.08)',color:'#007a8c'}}>
                        💬 {messages.length} mensagem{messages.length > 1 ? 's' : ''} recebida{messages.length > 1 ? 's' : ''}
                      </div>
                    )}

                    <button className="d-clinic-link" onClick={() => setAppMode('clinica')}>Ver painel completo →</button>
                  </div>
                </aside>
              </div>
            </div>

            {/* ===== MODO CLÍNICA ===== */}
            <div className="d-view-clinic">
              <ClinicDashboard
                {...shared}
                clinicFilter={clinicFilter}
                setClinicFilter={setClinicFilter}
                onSwitchToPatient={() => setAppMode('paciente')}
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

// ─── DASHBOARD CLÍNICA ─────────────────────────────────────────────────────────

function ClinicDashboard({ dayLabel, selectedDay, isReturn, journey, medications, contentItems, messages, recentActivities, completedMeds, totalMeds, nextMed, medPct, visualizedContent, totalContent, pendingMessages, confirmMed, clinicFilter, setClinicFilter, onSwitchToPatient }) {
  const [selectedPatient, setSelectedPatient] = useState('maria')

  const totalPatients = 47
  const inDayPatients = 38
  const pendingPatients = 7
  const awaitingTeam = pendingMessages > 0 ? 2 : 1  // sobe quando Maria envia mensagem

  const patientsData = [
    {
      id: 'maria', initials: 'MH', name: 'Maria Helena S.',
      condition: dayLabel,
      statusKey: 'ok', statusLabel: `${completedMeds}/${totalMeds} aplicações confirmadas hoje`,
      isLive: true,
    },
    ...OTHER_CLINIC_PATIENTS,
  ]

  const filteredPatients = patientsData.filter(p => {
    if (clinicFilter === 'todos') return true
    if (clinicFilter === 'emdia') return p.statusKey === 'ok'
    if (clinicFilter === 'pendencias') return p.statusKey === 'warn' || p.statusKey === 'info'
    if (clinicFilter === 'aguardando') return p.statusKey === 'msg' || (p.id === 'maria' && pendingMessages > 0)
    return true
  })

  return (
    <div className="d-dash">
      <header className="d-dash-header">
        <div className="d-dash-brand">
          <span className="d-dash-title">Painel de Acompanhamento</span>
          <span className="d-dash-sub">{totalPatients} pacientes em acompanhamento</span>
        </div>
        <div className="d-dash-tools">
          <div className="d-dash-search">
            <IcSearch size={14} color="#7a8694" />
            <input type="text" placeholder="Buscar paciente" readOnly />
          </div>
        </div>
      </header>

      {/* Indicadores gerais */}
      <div className="d-dash-overview">
        <div className="d-dash-ov-item ov-ok">
          <span className="ov-val">{inDayPatients}</span>
          <span className="ov-lbl">Em dia</span>
        </div>
        <div className="d-dash-ov-item ov-warn">
          <span className="ov-val">{pendingPatients}</span>
          <span className="ov-lbl">Com pendências</span>
        </div>
        <div className="d-dash-ov-item ov-msg">
          <span className="ov-val">{awaitingTeam + (pendingMessages > 0 ? 1 : 0)}</span>
          <span className="ov-lbl">Aguardando equipe</span>
        </div>
      </div>

      {/* Filtros */}
      <div className="d-dash-filters">
        {[
          { id:'todos', label:'Todos' },
          { id:'emdia', label:'Em dia' },
          { id:'pendencias', label:'Com pendências' },
          { id:'aguardando', label:'Aguardando equipe' },
        ].map(f => (
          <button key={f.id} className={`d-dash-filter-btn${clinicFilter===f.id?' active':''}`} onClick={() => setClinicFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="d-dash-body">

        {/* Sidebar */}
        <aside className="d-dash-sidebar">
          <div className="d-dash-plist">
            {filteredPatients.map(p => (
              <button key={p.id} className={`d-dash-pcard${selectedPatient===p.id?' active':''}`} onClick={() => setSelectedPatient(p.id)}>
                <div className="d-avatar d-avatar-sm" style={p.id !== 'maria' ? {background:'#7a8694'} : undefined}>{p.initials}</div>
                <div className="d-dash-pinfo">
                  <div className="d-dash-pname">{p.name}</div>
                  <div className="d-dash-psub">{p.condition}</div>
                  <div className={`d-dash-pstatus st-${p.statusKey}`}>
                    <span className={`dot dot-${p.statusKey === 'ok' ? 'ok' : p.statusKey === 'warn' ? 'warn' : p.statusKey === 'msg' ? 'info' : 'info'}`} />
                    {p.id === 'maria' && pendingMessages > 0 ? `${pendingMessages} mensagem aguardando` : p.statusLabel}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Painel principal */}
        <main className="d-dash-main">
          {selectedPatient === 'maria'
            ? <MariaPanel
                dayLabel={dayLabel} selectedDay={selectedDay} isReturn={isReturn}
                medications={medications} contentItems={contentItems}
                messages={messages} recentActivities={recentActivities}
                completedMeds={completedMeds} totalMeds={totalMeds}
                medPct={medPct} visualizedContent={visualizedContent}
                totalContent={totalContent} pendingMessages={pendingMessages}
              />
            : <OtherPatientPanel patient={OTHER_CLINIC_PATIENTS.find(p => p.id === selectedPatient)} />
          }
        </main>
      </div>
    </div>
  )
}

function MariaPanel({ dayLabel, selectedDay, isReturn, medications, contentItems, messages, recentActivities, completedMeds, totalMeds, medPct, visualizedContent, totalContent, pendingMessages }) {
  const adherenceJourney = 93

  // Gráfico de adesão por dia (D3 é calculado ao vivo)
  const chartData = [
    { d: 'D1', pct: 100 },
    { d: 'D2', pct: 88 },
    { d: 'D3', pct: medPct, active: true },
    { d: 'D4', pct: null },
    { d: 'D5', pct: null },
    { d: 'D6', pct: null },
    { d: 'D7', pct: null },
  ]

  const pendingMed = medications.find(m => m.status === 'next')
  const hasPending = pendingMed !== null

  return (
    <>
      {/* Hero */}
      <div className="d-dash-hero">
        <div className="d-dash-hero-info">
          <div className="d-avatar d-avatar-lg">MH</div>
          <div>
            <div className="d-dash-hero-name">Maria Helena S.</div>
            <div className="d-dash-hero-sub">{dayLabel}</div>
            <div className="d-dash-hero-meta">
              <span className="dot dot-ok" /> Em acompanhamento <span className="meta-sep">•</span> Última atividade há poucos minutos
            </div>
          </div>
        </div>
        <div className="d-dash-minis">
          <div className="d-dash-mini">
            <span className="m-val">{completedMeds}/{totalMeds}</span>
            <span className="m-lbl">Aplicações confirmadas</span>
          </div>
          <div className="d-dash-mini">
            <span className="m-val">{medPct}%</span>
            <span className="m-lbl">Adesão registrada</span>
          </div>
          <div className="d-dash-mini">
            <span className="m-val">{visualizedContent}/{totalContent}</span>
            <span className="m-lbl">Conteúdos</span>
          </div>
          <div className="d-dash-mini">
            <span className="m-val">{pendingMessages}</span>
            <span className="m-lbl">Mensagens</span>
          </div>
        </div>
      </div>

      <div className="d-dash-grid">

        {/* Coluna 1 */}
        <div className="c-card-col">

          {/* Pendências */}
          <div className="c-card">
            <div className="c-card-header">Pendências da jornada</div>
            {hasPending
              ? <div className="c-alert-box warn">
                  <span className="dot dot-warn" />
                  <div>
                    <div className="c-alert-title">Aplicação das {pendingMed?.time} ainda não confirmada</div>
                    <div className="c-alert-desc">{pendingMed?.name} · Status operacional da jornada.</div>
                  </div>
                </div>
              : <div className="c-alert-box ok">
                  <span className="dot dot-ok" />
                  <div>
                    <div className="c-alert-title">Nenhuma pendência operacional</div>
                    <div className="c-alert-desc">Aplicações em dia conforme a jornada.</div>
                  </div>
                </div>
            }
            {pendingMessages > 0 && (
              <div className="c-alert-box msg" style={{marginTop:8}}>
                <span className="dot dot-info" />
                <div>
                  <div className="c-alert-title">{pendingMessages} mensagem aguardando resposta da equipe</div>
                </div>
              </div>
            )}
          </div>

          {/* Mensagens */}
          {messages.length > 0 && (
            <div className="c-card">
              <div className="c-card-header">Mensagens recebidas</div>
              <div className="c-msg-list">
                {messages.map(m => (
                  <div key={m.id} className="c-msg-item">
                    <div className="c-msg-header">
                      <span className="c-msg-who">Maria Helena</span>
                      <span className="c-msg-time">{m.time}</span>
                    </div>
                    <span className="c-msg-topic-badge">{m.topic}</span>
                    <div className="c-msg-text">"{m.text}"</div>
                    <button className="c-msg-reply">Responder</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Atividades recentes */}
          <div className="c-card">
            <div className="c-card-header">Atividades recentes</div>
            <div className="c-recent">
              {recentActivities.map((act, i) => (
                <div key={i} className="c-recent-item">
                  <span className="c-recent-time">{act.time}</span>
                  <span className={`c-recent-label ${act.type === 'med' ? 'med' : act.type === 'msg' ? 'msg' : ''}`}>
                    {act.type === 'med' ? '✓' : act.type === 'msg' ? '💬' : '●'} {act.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Coluna 2 */}
        <div className="c-card-col">

          {/* Timeline de hoje */}
          <div className="c-card">
            <div className="c-card-header">Jornada de hoje</div>
            <div className="c-timeline">
              {medications.slice(0, 6).map((m, i) => (
                <div key={m.id} className={`c-tl-item ${m.status === 'done' ? 'done' : m.status === 'next' ? 'upcoming' : 'pending'}`}>
                  <div className="c-tl-dot">{m.status === 'done' && <IcCheck size={10} />}</div>
                  <div className="c-tl-content">
                    <span className="c-tl-time">{m.status === 'done' ? m.completedAt : m.time}</span>
                    <span className="c-tl-title">
                      {m.status === 'done' ? 'Aplicação confirmada' : m.status === 'next' ? 'Próxima aplicação' : 'Aplicação programada'}
                    </span>
                    <span className="c-tl-desc">{m.name}</span>
                  </div>
                </div>
              ))}
              {contentItems.filter(c => c.status === 'visualizado' && c.completedAt && c.day !== 'DIA 1' && c.day !== 'DIA 2').map(c => (
                <div key={c.id} className="c-tl-item done">
                  <div className="c-tl-dot"><IcCheck size={10} /></div>
                  <div className="c-tl-content">
                    <span className="c-tl-time">{c.completedAt}</span>
                    <span className="c-tl-title">Conteúdo visualizado</span>
                    <span className="c-tl-desc">{c.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conteúdos e adesão */}
          <div className="c-card">
            <div className="c-card-header">Conteúdos enviados</div>
            <div className="c-content-list">
              {contentItems.map(c => (
                <div key={c.id} className={`c-content-item ${c.status === 'visualizado' ? 'done' : c.status === 'programado' ? 'sched' : 'pend'}`}>
                  <div className="c-citem-icon">{c.status === 'visualizado' ? <IcCheck size={12}/> : '○'}</div>
                  <div>
                    <div className="c-citem-title">{c.title}</div>
                    <div className="c-citem-desc">
                      {c.status === 'visualizado' ? `Visualizado${c.completedAt ? ` às ${c.completedAt}` : ''}` : c.status === 'recomendado' ? 'Recomendado hoje' : 'Programado'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Adesão registrada (gráfico) */}
          <div className="c-card">
            <div className="c-card-header">Adesão registrada — jornada</div>
            <div className="c-evo-chart">
              {chartData.map((b, i) => (
                <div key={i} className={`c-evo-bar ${b.pct !== null ? 'filled' : 'empty'}${b.active ? ' active-day' : ''}`}
                  style={b.pct !== null ? { '--bar-h': `${Math.max(b.pct, 20)}%` } : {}}>
                  <span className="c-evo-pct">{b.pct !== null ? `${b.pct}%` : '—'}</span>
                  <span className="c-evo-day">{b.d}</span>
                </div>
              ))}
            </div>
            <div className="c-evo-stats">
              <div className="c-evo-stat"><span>Geral</span> {adherenceJourney}%</div>
              <div className="c-evo-stat"><span>Hoje</span> {medPct}%</div>
            </div>
          </div>

        </div>
      </div>

      {/* Retorno: resumo extra */}
      {isReturn && (
        <div className="c-card" style={{marginTop:12}}>
          <div className="c-card-header">Resumo para o retorno</div>
          <div style={{padding:'8px 0',display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}}>
            <div className="d-dash-mini"><span className="m-val">91%</span><span className="m-lbl">Aplicações confirmadas</span></div>
            <div className="d-dash-mini"><span className="m-val">4/4</span><span className="m-lbl">Orientações visualizadas</span></div>
            <div className="d-dash-mini"><span className="m-val">{messages.length}</span><span className="m-lbl">Mensagens enviadas</span></div>
          </div>
        </div>
      )}
    </>
  )
}

function OtherPatientPanel({ patient }) {
  if (!patient) return null
  return (
    <div style={{padding:'20px',textAlign:'center',color:'#7a8694'}}>
      <div className="d-avatar d-avatar-lg" style={{background:'#7a8694',margin:'0 auto 12px'}}>{patient.initials}</div>
      <div style={{fontWeight:700,color:'#1a2634',marginBottom:4}}>{patient.name}</div>
      <div style={{fontSize:'0.75rem',marginBottom:8}}>{patient.condition}</div>
      <div className={`d-dash-pstatus st-${patient.statusKey}`} style={{justifyContent:'center'}}>
        <span className={`dot dot-${patient.statusKey === 'ok' ? 'ok' : patient.statusKey === 'warn' ? 'warn' : 'info'}`} />
        {patient.statusLabel}
      </div>
      <p style={{fontSize:'0.7rem',color:'#b0b8c2',marginTop:20}}>Demonstração: selecione Maria Helena para ver o painel completo.</p>
    </div>
  )
}

// ─── TELA HOME PACIENTE ────────────────────────────────────────────────────────

function HomeScreen({ dayLabel, nextMed, confirmMed, completedMeds, totalMeds, medPct, medications, go, setShowMsgScreen }) {
  const confirmedToday = medications.filter(m => m.status === 'done').length
  const progressPct = Math.round((confirmedToday / medications.length) * 100)

  return (
    <>
      <AppBar rightSlot={<button className="app-bell-btn"><IcBell /></button>} />
      <div className="app-scroll">
        <div className="app-greeting">
          <div className="d-avatar d-avatar-sm">MH</div>
          <div>
            <div className="app-greeting-name">Olá, Maria Helena</div>
            <div className="app-greeting-sub">{dayLabel}</div>
          </div>
        </div>

        {/* Card próxima medicação */}
        {nextMed ? (
          <div className="app-care-card">
            <div className="app-care-header">
              <span className="app-care-label">PRÓXIMA MEDICAÇÃO</span>
              <span className="app-care-today">{nextMed.time}</span>
            </div>
            <div className="app-care-main">{nextMed.name}</div>
            <div className="app-care-note">
              Próxima aplicação programada para {nextMed.time}
            </div>
            <button className="app-care-btn" onClick={() => confirmMed(nextMed.id)}>
              <IcCheck /> Já apliquei
            </button>
          </div>
        ) : (
          <div className="app-care-card app-care-done-card">
            <IcCheck size={16} />
            <div>
              <div style={{fontWeight:700,fontSize:'0.8rem',color:'#004d80'}}>Todas as aplicações de hoje confirmadas</div>
              <div style={{fontSize:'0.65rem',color:'#59636e',marginTop:2}}>Excelente adesão registrada!</div>
            </div>
          </div>
        )}

        {/* Régua do dia */}
        <div className="app-day-track">
          <div className="app-day-track-header">
            <span className="app-day-track-label">MEDICAÇÕES DE HOJE</span>
            <span className="app-day-track-count">{confirmedToday} de {medications.length} confirmadas</span>
          </div>
          <div className="app-med-ruler">
            {medications.map(m => (
              <div key={m.id} className={`app-ruler-dot ruler-${m.status}`} title={`${m.time} · ${m.name}`}>
                {m.status === 'done' && <IcCheck size={6} />}
              </div>
            ))}
          </div>
          <div className="app-progress-bar" style={{margin:'6px 0 0'}}>
            <div className="app-progress-fill" style={{width:`${progressPct}%`}} />
          </div>
          <div style={{display:'flex',justifyContent:'flex-end',marginTop:3}}>
            <span style={{fontSize:'0.6rem',color:'#7a8694',fontWeight:600}}>{progressPct}%</span>
          </div>
        </div>

        {/* Módulos de navegação rápida */}
        <div className="app-modules">
          <button className="app-module" onClick={() => go('cuidados')}>
            <div className="app-module-icon-wrap mod-blue"><IcSteth size={15} /></div>
            <span className="app-mod-title">Cuidados de hoje</span>
            <span className="app-mod-sub">{medications.filter(m => m.status !== 'done').length} pendentes</span>
            <div className="app-mod-dots"><span/><span/><span/></div>
          </button>
          <button className="app-module" onClick={() => go('video')}>
            <div className="app-module-icon-wrap mod-teal"><IcPlay size={15} /></div>
            <span className="app-mod-title">Vídeo orientativo</span>
            <span className="app-mod-sub app-mod-badge">▶ 1 min</span>
          </button>
          <button className="app-module" onClick={() => setShowMsgScreen(true)}>
            <div className="app-module-icon-wrap mod-slate"><IcMsg size={15} /></div>
            <span className="app-mod-title">Falar com a equipe</span>
            <span className="app-mod-sub">Enviar dúvida</span>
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

function CuidadosScreen({ medications, careTasks, completedMeds, totalMeds, medPct, confirmMed, cuidadosTab, setCuidadosTab }) {

  return (
    <>
      <AppBar />
      <div className="app-scroll">
        <div className="app-inner-tabs">
          <button className={`app-inner-tab${cuidadosTab==='medicacoes'?' active':''}`} onClick={() => setCuidadosTab('medicacoes')}>Medicações</button>
          <button className={`app-inner-tab${cuidadosTab==='cuidados'?' active':''}`} onClick={() => setCuidadosTab('cuidados')}>Cuidados Gerais</button>
        </div>

        {cuidadosTab === 'medicacoes' ? (
          <>
            <div className="app-section-header">
              <span className="app-section-title">Medicações de hoje</span>
              <span className="app-section-badge">{completedMeds}/{totalMeds}</span>
            </div>
            <div className="app-med-summary">
              <div className="app-med-stat">
                <span className="app-med-val">{completedMeds}/{totalMeds}</span>
                <span className="app-med-lbl">aplicações confirmadas</span>
              </div>
              <div className="app-med-divider" />
              <div className="app-med-stat">
                <span className="app-med-val">{medPct}%</span>
                <span className="app-med-lbl">adesão registrada</span>
              </div>
            </div>
            <div className="app-med-timeline">
              {medications.map((m, i) => {
                const isDone = m.status === 'done'
                const isNext = m.status === 'next'
                const status = isDone ? 'done' : isNext ? 'next' : 'scheduled'
                return (
                  <div key={m.id} className={`app-med-item app-med-${status}`}>
                    <div className="app-med-dot-col">
                      <div className={`app-med-dot dot-${status}`}>{isDone && <IcCheck size={8} />}</div>
                      {i < medications.length-1 && <div className="app-med-line" />}
                    </div>
                    <div className="app-med-info">
                      <span className="app-med-time">{isDone ? m.completedAt : m.time}</span>
                      <span className="app-med-name">{m.name}</span>
                      {isDone && <span className="app-med-applied">Confirmado às {m.completedAt}</span>}
                    </div>
                    <span className={`app-med-badge badge-${status}`}>{isDone ? 'Confirmado' : isNext ? 'Próximo' : 'Programado'}</span>
                    {isNext && <button className="app-task-action" onClick={() => confirmMed(m.id)}>Aplicar</button>}
                  </div>
                )
              })}
            </div>
          </>
        ) : (
          <>
            <div className="app-section-header">
              <span className="app-section-title">Cuidados gerais</span>
              <span className="app-section-badge">{careTasks.filter(t => t.done).length}/{careTasks.length}</span>
            </div>
            <div className="app-task-list">
              {careTasks.map(task => (
                <div key={task.id} className={`app-task app-task-${task.done ? 'done' : 'pending'}`}>
                  <div className={`app-task-check ${task.done ? 'checked' : ''}`}>{task.done && <IcCheck />}</div>
                  <div className="app-task-body">
                    <span className="app-task-label">{task.label}</span>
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

// ─── TELA CONTEÚDO PACIENTE ────────────────────────────────────────────────────

function ConteudoScreen({ contentItems, visualizedContent, totalContent, markContentDone, go, conteudoTab, setConteudoTab }) {
  const statusColors = { visualizado:'#007a8c', recomendado:'#004d80', novo:'#0077a8', programado:'#b0b8c2' }
  const statusLabels = { visualizado:'Visualizado', recomendado:'Recomendado', novo:'Novo', programado:'Programado' }

  return (
    <>
      <AppBar />
      <div className="app-scroll">
        <div className="app-inner-tabs">
          <button className={`app-inner-tab${conteudoTab==='jornada'?' active':''}`} onClick={() => setConteudoTab('jornada')}>Jornada</button>
          <button className={`app-inner-tab${conteudoTab==='orientacoes'?' active':''}`} onClick={() => setConteudoTab('orientacoes')}>Orientações</button>
        </div>

        {conteudoTab === 'jornada' ? (
          <>
            <div className="app-section-header">
              <span className="app-section-title">Conteúdos da jornada</span>
              <span className="app-section-badge">{visualizedContent}/{totalContent} vistos</span>
            </div>
            <div style={{padding:'0 12px 6px'}}>
              <div className="app-progress-bar">
                <div className="app-progress-fill" style={{width:`${(visualizedContent/totalContent)*100}%`}} />
              </div>
            </div>
            <div className="app-content-list">
              {contentItems.map(item => (
                <button
                  key={item.id}
                  className={`app-content-card ${item.status === 'programado' ? 'disabled' : ''}`}
                  onClick={() => {
                    if (item.isVideo && item.status !== 'programado') go('video')
                  }}
                >
                  <div className="app-content-day-badge">{item.day}</div>
                  <div className="app-content-row">
                    <div className={`app-content-icon-wrap cw-${item.status}`}>
                      {item.isVideo ? <IcPlay size={14} /> : <IcDoc size={14} />}
                    </div>
                    <div className="app-content-body">
                      <span className="app-content-title">{item.title}</span>
                      <span className="app-content-sub">{item.type}</span>
                    </div>
                    <span className="app-content-status-badge" style={{color: statusColors[item.status]}}>
                      {statusLabels[item.status]}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="app-section-header"><span className="app-section-title">Orientações da sua jornada</span></div>
            <div className="app-orientacoes">
              {[
                { period: 'Hoje', accent: '#004d80', items: ['Pingar o colírio nos horários indicados', 'Evitar tocar ou coçar os olhos'] },
                { period: 'Amanhã', accent: '#0077a8', items: ['Manter os mesmos cuidados', 'Observar qualquer desconforto incomum'] },
                { period: 'Próximos dias', accent: '#7a8694', items: ['Seguir o plano de medicação', 'Assistir às orientações recomendadas', 'Preparar-se para o retorno'] },
              ].map((bloco, bi) => (
                <div key={bi} className="app-orientacao-bloco">
                  <div className="app-orientacao-period" style={{color: bloco.accent}}>
                    <span className="app-orientacao-dot" style={{background: bloco.accent}} />{bloco.period}
                  </div>
                  <div className="app-orientacao-items">
                    {bloco.items.map((item, ii) => (
                      <div key={ii} className="app-orientacao-item">
                        <IcChevRight size={10} color={bloco.accent} /><span>{item}</span>
                      </div>
                    ))}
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

// ─── TELA MENSAGEM PACIENTE ────────────────────────────────────────────────────

function MessageScreen({ goBack, msgTopic, setMsgTopic, msgText, setMsgText, msgSent, sendMessage, messages }) {
  const topics = ['Medicação', 'Cuidados', 'Retorno', 'Outra dúvida']
  return (
    <>
      <AppBar onBack={goBack} title="Falar com a equipe" />
      <div className="app-scroll">
        <div style={{padding:'10px 12px'}}>
          {messages.length > 0 && (
            <div style={{marginBottom:12}}>
              <div className="app-section-title" style={{fontSize:'0.65rem',padding:'0 0 6px'}}>Mensagens enviadas</div>
              {messages.map(m => (
                <div key={m.id} className="app-sent-msg">
                  <div className="app-sent-header">
                    <span className="c-msg-topic-badge">{m.topic}</span>
                    <span style={{fontSize:'0.6rem',color:'#7a8694'}}>{m.time}</span>
                  </div>
                  <div style={{fontSize:'0.7rem',color:'#3a4a5a',marginTop:4}}>"{m.text}"</div>
                  <div style={{fontSize:'0.6rem',color:'#007a8c',marginTop:4}}>✓ Mensagem enviada à equipe</div>
                </div>
              ))}
            </div>
          )}

          <div className="app-section-title" style={{fontSize:'0.65rem',padding:'0 0 8px'}}>Nova mensagem</div>
          <div className="app-msg-topics">
            {topics.map(t => (
              <button key={t} className={`app-msg-topic-btn${msgTopic===t?' active':''}`} onClick={() => setMsgTopic(t)}>{t}</button>
            ))}
          </div>
          <textarea
            className="app-msg-textarea"
            placeholder="Escreva sua dúvida..."
            value={msgText}
            onChange={e => setMsgText(e.target.value)}
            rows={4}
          />
          {msgSent
            ? <div className="app-care-done"><IcCheck /><span>Mensagem enviada à equipe</span></div>
            : <button className="app-care-btn" style={{width:'100%',marginTop:8}} onClick={sendMessage}>
                Enviar mensagem
              </button>
          }
        </div>
      </div>
    </>
  )
}

// ─── TELA PERFIL PACIENTE ──────────────────────────────────────────────────────

function PerfilScreen({ dayLabel, completedMeds, totalMeds, medPct, visualizedContent, totalContent, messages }) {
  const milestones = [
    { label: 'Dia 1', note: 'Jornada iniciada' },
    { label: 'Dia 2', note: 'Primeiro conteúdo concluído' },
    { label: 'Dia 3', note: 'Medicação confirmada · Hoje', active: true },
    { label: 'Retorno', note: '20 mai · 10:30', next: true },
  ]
  return (
    <>
      <AppBar />
      <div className="app-scroll">
        <div className="app-profile-hero">
          <div className="d-avatar d-avatar-xl">MH</div>
          <div className="app-profile-name">Maria Helena</div>
          <div className="app-profile-status">{dayLabel}</div>
          <div className="app-profile-day-badge">Dia 3 de 7</div>
        </div>

        <div className="app-profile-stats">
          <div className="app-profile-stat">
            <span className="app-pstat-val">{medPct}%</span>
            <span className="app-pstat-lbl">Adesão registrada</span>
          </div>
          <div className="app-profile-stat">
            <span className="app-pstat-val">{completedMeds}/{totalMeds}</span>
            <span className="app-pstat-lbl">Aplicações confirmadas</span>
          </div>
          <div className="app-profile-stat">
            <span className="app-pstat-val">{visualizedContent}/{totalContent}</span>
            <span className="app-pstat-lbl">Conteúdos vistos</span>
          </div>
          <div className="app-profile-stat">
            <span className="app-pstat-val">{messages.length}</span>
            <span className="app-pstat-lbl">Mensagens enviadas</span>
          </div>
        </div>

        <div style={{padding:'0 12px 10px'}}>
          <div className="app-profile-appt">
            <IcCalendar size={14} color="#004d80" />
            <div>
              <div style={{fontSize:'0.62rem',fontWeight:600,color:'#1a2634'}}>Próximo retorno</div>
              <div style={{fontSize:'0.65rem',color:'#004d80',fontWeight:700,marginTop:1}}>20 mai · 10:30</div>
            </div>
          </div>
        </div>

        {/* Mini timeline da jornada */}
        <div style={{padding:'0 12px 16px'}}>
          <div className="app-section-title" style={{fontSize:'0.62rem',marginBottom:10}}>Sua jornada</div>
          <div className="app-journey-tl">
            {milestones.map((m, i) => (
              <div key={i} className={`app-jmile ${m.active ? 'active' : m.next ? 'next' : 'done'}`}>
                <div className="app-jmile-dot" />
                {i < milestones.length - 1 && <div className="app-jmile-line" />}
                <div className="app-jmile-label">{m.label}</div>
                <div className="app-jmile-note">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

// ─── TELA VÍDEO ────────────────────────────────────────────────────────────────

function VideoScreen({ goBack, contentItems, markContentDone }) {
  const videoItem = contentItems.find(c => c.id === 'ct3') || contentItems[0]
  const isWatched = videoItem?.status === 'visualizado'

  return (
    <>
      <AppBar onBack={goBack} title="Vídeo orientativo" />
      <div className="app-scroll">
        <div style={{padding:'10px 12px 0'}}>
          <div className="app-video-badges">
            <span className="app-video-badge">▶ 1 min</span>
            <span className="app-video-badge">Orientação da equipe</span>
          </div>
          <div className="app-video-title">Como aplicar o colírio corretamente</div>
          <div className="app-video-sub">Veja em poucos segundos a forma correta de aplicar o colírio sem encostar o frasco nos olhos.</div>
        </div>
        <div className="app-video-player">
          <video controls playsInline style={{ width:'100%', height:'100%', display:'block', objectFit:'cover' }} src="./video.mp4" />
        </div>
        <div style={{padding:'10px 12px 0'}}>
          <div className="app-video-tips-title">O que lembrar</div>
          <div className="app-video-tips">
            {['1 gota é suficiente','Evite encostar o frasco nos olhos','Feche suavemente após aplicar'].map((tip,i) => (
              <div key={i} className="app-video-tip">
                <span className="app-video-tip-num">{i+1}</span><span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{padding:'10px 12px 12px'}}>
          {isWatched
            ? <div className="app-care-done"><IcCheck /><span>Conteúdo visualizado</span></div>
            : <button className="app-care-btn" onClick={() => markContentDone('ct3')}>
                <IcCheck /> Marcar como assistido
              </button>
          }
        </div>
      </div>
    </>
  )
}

// ─── TELA FAQ ─────────────────────────────────────────────────────────────────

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

// ─── TELA RETORNO ─────────────────────────────────────────────────────────────

function ReturnScreen({ completedMeds, totalMeds, medPct, visualizedContent, totalContent, messages }) {
  const milestones = [
    { d: 'Dia 1', note: 'Jornada iniciada' },
    { d: 'Dia 3', note: 'Orientação atualizada' },
    { d: 'Dia 5', note: 'Novo conteúdo disponibilizado' },
    { d: 'Dia 7', note: 'Retorno programado' },
  ]
  return (
    <div className="app-screen-return">
      <AppBar />
      <div className="app-scroll">
        <div style={{padding:'16px 14px'}}>
          <div className="app-return-title">Resumo da jornada</div>
          <div className="app-return-stats">
            <div className="app-return-stat"><span className="app-return-val">91%</span><span className="app-return-label">Aplicações confirmadas</span></div>
            <div className="app-return-stat"><span className="app-return-val">{visualizedContent}/4</span><span className="app-return-label">Orientações vistas</span></div>
            <div className="app-return-stat"><span className="app-return-val">{messages.length}</span><span className="app-return-label">Mensagens enviadas</span></div>
          </div>
          <div className="app-return-appointment">
            <IcCalendar color="#004d80" />
            <div>
              <div style={{fontSize:'0.65rem',fontWeight:600,color:'#1a2634'}}>Próxima consulta</div>
              <div style={{fontSize:'0.65rem',fontWeight:700,color:'#004d80',marginTop:1}}>20 mai · 10:30</div>
            </div>
          </div>
          <div className="app-return-progress">
            <div className="app-return-progress-label"><span>Adesão registrada</span><span>91%</span></div>
            <div className="app-return-progress-bar"><div className="app-return-progress-fill" style={{width:'91%'}} /></div>
          </div>
          <div className="app-section-header" style={{paddingTop:12}}><span className="app-section-title">Histórico da jornada</span></div>
          <div className="app-journey-tl" style={{paddingTop:4}}>
            {milestones.map((m, i) => (
              <div key={i} className="app-jmile done">
                <div className="app-jmile-dot" />
                {i < milestones.length-1 && <div className="app-jmile-line" />}
                <div className="app-jmile-label">{m.d}</div>
                <div className="app-jmile-note">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Componentes de UI ─────────────────────────────────────────────────────────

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
function IcMsg({size=16,color='currentColor'}) { return <svg {...svgProps(size,color)}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> }
