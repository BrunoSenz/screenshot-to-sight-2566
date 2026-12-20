import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Battery, BatteryCharging, Bike, Check, CheckCheck, ChevronRight, CircleCheck, CircleHelp, Fingerprint, LogIn, Menu, Pause, Play, QrCode, ScanLine, Shield, ShieldCheck, Sparkles, Truck, X, Zap } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Brand, PhoneVisual, VaccineVisual } from '@/components/vellar-visuals';
import { brands, faqs, vellar } from '@/components/vellar-content';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Vellar Protect+ | Proteção inteligente para mobilidade elétrica' },
    { name: 'description', content: 'Proteção para motos elétricas, scooters e e-bikes. Conheça as soluções da Vellar para cuidar do seu veículo e dos seus componentes.' },
    { property: 'og:title', content: 'Vellar — Sua liberdade. Nossa proteção.' },
    { property: 'og:description', content: 'Proteção para sua moto elétrica, scooter ou e-bike. Conheça a Vellar.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Home,
});
const coverage = [
  { icon: ShieldCheck, title: 'Roubo e furto', text: 'Mais tranquilidade para proteger seu veículo no dia a dia.' },
  { icon: Battery, title: 'Furto da bateria', text: 'Seu veículo não é a única coisa que merece proteção. A bateria também.' },
  { icon: Zap, title: 'Colisões e quedas', text: 'Cobertura para colisões e quedas, conforme as condições de adesão.' },
  { icon: Truck, title: 'Guincho 24 horas', text: 'Guincho 24 horas, com até duas utilizações por ano.' },
];
const brazilTargets = [
  ['AC', 112, 275], ['AL', 414, 246], ['AP', 270, 83], ['AM', 183, 174],
  ['BA', 365, 305], ['CE', 385, 190], ['DF', 292, 335], ['ES', 405, 390],
  ['GO', 270, 320], ['MA', 330, 190], ['MT', 220, 290], ['MS', 235, 380],
  ['MG', 355, 365], ['PA', 280, 155], ['PB', 415, 220], ['PR', 300, 430],
  ['PE', 410, 232], ['PI', 350, 235], ['RJ', 390, 410], ['RN', 425, 198],
  ['RS', 270, 490], ['RO', 160, 270], ['RR', 190, 90], ['SC', 300, 462],
  ['SP', 335, 405], ['SE', 410, 260], ['TO', 310, 260],
] as const;
const steps = [
  ['Adesão', 'Escolha a proteção para sua moto, scooter ou e-bike.'],
  ['Receba seu kit', 'Você recebe em casa o kit de identificação antifurto.'],
  ['Instalação', 'Instale os identificadores no veículo e nos componentes indicados.'],
  ['Vistoria digital', 'Envie os registros para conferência da equipe.'],
  ['Ativação', 'Com as etapas concluídas e validadas, sua proteção é ativada.'],
];
function ProtectPlus() { return <><span className="protect-name">Vellar Protect</span><span className="protect-plus">+</span></>; }

function VehicleTypeIcon({ type }: { type: 'moto' | 'scooter' | 'ebike' }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <svg viewBox="0 0 44 40" width="30" height="30" aria-hidden="true" {...common}>
    {type === 'moto' && <><circle cx="9" cy="29" r="5.5"/><circle cx="35" cy="29" r="5.5"/><path d="M9 29l7-13h9l10 13M16 16l-3-4h-4M18 16l5 8h8M22 24l-5 5M29 13h6l3 4M29 13l-3 5M19 16h8l4 5"/></>}
    {type === 'scooter' && <><circle cx="9" cy="30" r="5"/><circle cx="35" cy="30" r="5"/><path d="M9 30h20l-5-5 5-15h5M29 10h7M24 25H16M16 25l-4-9M12 16h-4M19 25l-2 5"/></>}
    {type === 'ebike' && <><circle cx="9" cy="29" r="5.5"/><circle cx="35" cy="29" r="5.5"/><path d="M9 29l8-14 9 14H9l8-14h8l10 14M27 15h5l3 14M16 15h-4M21 15h5"/><rect x="19" y="18" width="6" height="8" rx="1.2"/><path d="M22 19.5l-1 2h2l-1 2"/></>}
  </svg>;
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [showWhatsappHint, setShowWhatsappHint] = useState(true);
  const [modal, setModal] = useState<'contact' | 'consultation' | 'conditions' | null>(null);
  const [leadStep, setLeadStep] = useState(0);
  const [leadStatus, setLeadStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [leadError, setLeadError] = useState('');
  const [leadDirection, setLeadDirection] = useState<1 | -1>(1);
  const [municipalities, setMunicipalities] = useState<{ name: string; state: string }[]>([]);
  const [customVehicle, setCustomVehicle] = useState(false);
  const [lead, setLead] = useState({ vehicleType: '', brand: '', model: '', year: '', city: '', state: '', name: '', whatsapp: '', email: '', consent: false });
  const updateLead = (field: keyof typeof lead, value: string | boolean) => setLead(current => ({ ...current, [field]: value }));
  const leadFields = ['vehicleType', 'brand', 'year', 'city', 'name', 'whatsapp', 'email'] as const;
  const leadField = leadFields[leadStep];
  const leadInputValue = leadField ? String(lead[leadField] || '') : '';
  const vehicleModels: Record<string, string[]> = { GOO: ['G3', 'G5', 'G8', 'G10', 'V8', 'V8 Pro', 'X11', 'X12'], HITWAY: ['FX6', 'BK6S', 'H5'], SHINERAY: ['SE1', 'SE2', 'PT3'], VOLTZ: ['EV1', 'EVS', 'EVS Work'], WATTS: ['W125', 'W160', 'W-Trail'], TAILG: ['T1', 'T2', 'T3'], NIU: ['NQi', 'MQi', 'UQi'], YADEA: ['G5', 'G6', 'C1S'], CALOI: ['E-Vibe', 'E-Vibe City Tour'], SENSE: ['Move', 'Easy', 'Impuls'], XIAOMI: ['Mi Electric Scooter', 'Electric Scooter 4'] };
  const years = Array.from({ length: new Date().getFullYear() - 2000 + 2 }, (_, index) => String(new Date().getFullYear() + 1 - index));
  useEffect(() => { fetch('https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome').then(response => response.ok ? response.json() : []).then((items: { nome: string; microrregiao?: { mesorregiao?: { UF?: { sigla?: string } } } }[]) => setMunicipalities(items.map(item => ({ name: item.nome, state: item.microrregiao?.mesorregiao?.UF?.sigla || '' })).filter(item => item.state))).catch(() => setMunicipalities([])); }, []);
  const advanceLead = (value?: string) => {
    if (leadStep === 0 && value) updateLead('vehicleType', value);
    setLeadError('');
    setLeadDirection(1);
    setLeadStep(step => Math.min(step + 1, 6));
  };
  const goBackLead = () => {
    setLeadError('');
    setLeadDirection(-1);
    setLeadStep(step => Math.max(step - 1, 0));
  };
  const handleLeadStep = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = leadInputValue.trim();
    if (!value || (leadStep === 1 && (!lead.brand || (!lead.model && !customVehicle)))) { setLeadError('Selecione a marca e o modelo para continuar.'); return; }
    if (leadStep === 6) {
      if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)) { setLeadError('Informe um e-mail válido.'); return; }
      void handleLeadSubmit();
      return;
    }
    if (leadStep === 5 && value.replace(/\\D/g, '').length < 10) { setLeadError('Informe um WhatsApp com DDD.'); return; }
    setLeadError('');
    setLeadDirection(1);
    setLeadStep(step => Math.min(step + 1, 6));
  };
  const handleLeadSubmit = async () => {
    if (!lead.consent) { setLeadError('Marque a autorização para enviar sua solicitação.'); return; }
    setLeadStatus('sending');
    setLeadError('');
    try {
      const response = await fetch('https://formsubmit.co/ajax/vellarbrasil@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Tipo_de_veiculo: lead.vehicleType,
          Marca_e_modelo: [lead.brand, lead.model].filter(Boolean).join(' '),
          Ano: lead.year,
          Cidade_e_estado: lead.city,
          Nome: lead.name,
          WhatsApp: lead.whatsapp,
          Email: lead.email,
          Autorizacao_de_contato: 'Sim',
          _subject: `Novo interessado em proteção Vellar — ${lead.name}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: lead.email,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success === 'false' || result.success === false) throw new Error(result.message || 'Não foi possível enviar seus dados.');
      setLeadStatus('success');
    } catch (error) {
      setLeadStatus('error');
      setLeadError(error instanceof Error ? error.message : 'Falha no envio. Tente novamente.');
    }
  };
  useEffect(() => { setHydrated(true); if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true); }, []);
  useEffect(() => { const timeout = window.setTimeout(() => setShowWhatsappHint(false), 2700); return () => window.clearTimeout(timeout); }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = document.querySelectorAll<HTMLElement>(
      '.section-heading, .ecosystem-card, .national-heading, .national-map, .lead-heading, .lead-card, .feature-copy, .vaccine-visual, .phone-scene, .coverage-card, .coverage-bottom, .step, .difference-inner > div, .faq-list, .final-section > :not(.final-glow)'
    );
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    elements.forEach(element => {
      element.classList.add('scroll-reveal');
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  const contact = () => {
    if (vellar.whatsapp) window.open(`https://wa.me/${vellar.whatsapp}?text=${encodeURIComponent('Olá! Quero conhecer a proteção Vellar para meu veículo elétrico.')}`, '_blank', 'noopener,noreferrer');
    else setModal('contact');
  };
  return <main>
    <header className="floating-nav"><a href="#inicio" aria-label="Vellar — início"><Brand/></a><nav aria-label="Navegação principal" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>{[['#protecao', 'Protect+'], ['#vacina', 'Vacina Antifurto'], ['#consulta', 'Vellar ID'], ['#como-funciona', 'Como funciona'], ['#sobre', 'Sobre']].map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label === 'Protect+' ? <>Protect<span className="protect-plus">+</span></> : label}</a>)}<a href="/login" className="nav-member-link" onClick={() => setMenuOpen(false)}><LogIn size={15}/> Área do associado</a></nav><button className="button nav-cta" onClick={contact}>Proteja seu veículo <ArrowUpRight size={15}/></button><button className="menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></header>
    <section id="inicio" className="hero"><picture className="hero-picture"><source media="(max-width: 600px)" srcSet="/images/hero-moto-mobile.jpeg"/><img className="hero-image" src="/images/hero-moto.jpeg" alt="Moto elétrica robusta preta em um estúdio com iluminação verde" fetchPriority="high"/></picture><div className="hero-shade"/><div className="hero-content container"><span className="eyebrow hero-eyebrow"><span className="status-dot"/> PROTEÇÃO PARA SUA MOBILIDADE ELÉTRICA</span><h1>Sua liberdade.<br/>Nossa <span>proteção.</span></h1><p>Sua moto elétrica faz parte da sua rotina.<br/>Proteja seu veículo e siga com mais tranquilidade.</p><div className="hero-actions"><button className="button" onClick={contact}>Quero proteger meu veículo <ArrowUpRight size={18}/></button><a href="#sobre" className="text-link">Conheça a Vellar <ArrowRight size={16}/></a></div><div className="hero-proof"><ShieldCheck size={16}/><span>Proteção para seu veículo</span><span className="proof-divider"/><Fingerprint size={16}/><span>Identificação antifurto</span></div></div><div className="hero-vehicle-label"><span className="status-dot"/><div>MOBILIDADE ELÉTRICA<strong>Seu próximo destino. Mais seguro.</strong></div></div><div className="hero-bottom container"><span>Sua mobilidade é elétrica. Sua proteção também pode ser.</span><a href="#ecossistema" aria-label="Explorar o ecossistema Vellar"><ArrowDown size={18}/></a><span>MAIS TRANQUILIDADE NO SEU DIA A DIA</span></div></section>
    <section className="brands-section" aria-label="Marcas compatíveis"><div className="container brands-heading"><span>PROTEÇÃO QUE ACOMPANHA SUA ESCOLHA</span>{hydrated && <button className="carousel-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reproduzir carrossel de marcas' : 'Pausar carrossel de marcas'}>{paused ? <Play size={12}/> : <Pause size={12}/>}</button>}</div><div className="marquee"><div className={`marquee-track ${paused ? 'is-paused' : ''}`}>{[0, 1].map(copy => <div className="brand-set" key={copy} aria-hidden={copy === 1}>{brands.map((brand, i) => <span className={`manufacturer manufacturer-${i % 4}`} key={brand}>{brand}</span>)}</div>)}</div></div><p>Para motos elétricas, scooters, e-bikes e outros autopropelidos.</p></section>
    <section id="protecao" className="section coverage-section"><div className="container">
      <div className="protect-intro">
        <div className="protect-intro-copy"><span className="eyebrow"><span className="tiny-line"/> VELLAR PROTECT<span className="protect-plus">+</span></span><h2>Proteção completa.<br/><span>Mais tranquilidade.</span></h2></div>
        <p>Um cuidado pensado para acompanhar sua mobilidade elétrica — do veículo aos componentes que fazem parte dele.</p>
      </div>
      <div className="protect-coverage-layout">
        <article className="protect-main-coverage"><img className="protect-main-image" src="/images/traseira-moto-vacina.jpeg" alt="Detalhe traseiro de uma moto elétrica com identificação antifurto Vellar" loading="lazy"/><div className="protect-main-top"><span>01 / COBERTURA</span><ShieldCheck size={22}/></div><div><h3>{coverage[0].title}</h3><p>{coverage[0].text}</p></div><span className="protect-main-watermark">+</span></article>
        <div className="protect-support-list">{coverage.slice(1).map(({icon: Icon, title, text}, i) => <article className="protect-support-item" key={title}><span className="protect-support-index">0{ i + 2 }</span><span className="protect-support-icon"><Icon size={20}/></span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="protect-support-arrow" size={16}/></article>)}</div>
      </div>
      <div className="protect-bundle">
        <div className="protect-bundle-heading"><span className="eyebrow"><span className="status-dot"/> JÁ INCLUÍDOS NO PROTECT+</span><h3>Mais soluções.<br/><span>Sem custo adicional.</span></h3><p>O Vellar ID e a Vacina Antifurto fazem parte do Vellar Protect+. Você não precisa contratar esses recursos separadamente.</p></div>
        <div className="protect-bundle-items"><a href="#vacina" className="protect-bundle-item"><span className="protect-bundle-icon"><Fingerprint size={22}/></span><span><small>IDENTIFICAÇÃO ANTIFURTO</small><strong>Vacina Antifurto</strong><em>Inclusa no Protect+</em></span><ArrowUpRight size={17}/></a><a href="#consulta" className="protect-bundle-item"><span className="protect-bundle-icon"><ScanLine size={22}/></span><span><small>CONSULTA E IDENTIDADE</small><strong>Vellar ID</strong><em>Incluso no Protect+</em></span><ArrowUpRight size={17}/></a></div>
      </div>
      <div className="protect-foot"><span><CheckCheck size={15}/> Um único serviço. Um conjunto integrado de proteção.</span><button onClick={() => setModal('conditions')}>Consultar condições e regras <ArrowUpRight size={14}/></button></div>
    </div></section>

    <section id="ecossistema" className="section ecosystem container"><div className="section-heading centered"><span className="eyebrow"><span className="tiny-line"/> MUITO ALÉM DA PROTEÇÃO</span><h2>Três soluções.<br className="mobile-break"/> Uma só tranquilidade.</h2><p>Soluções para proteger seu veículo, ajudar a prevenir furtos<br className="desktop-break"/> e consultar as informações de identificação.</p></div><div className="ecosystem-grid"><a href="#protecao" className="ecosystem-card"><div className="icon-box"><ShieldCheck/></div><span className="card-number">01 / PROTEGER</span><h3><ProtectPlus/></h3><p>Proteção para sua moto elétrica, scooter ou e-bike.</p><span className="card-link">Mais segurança no caminho <ArrowUpRight size={18}/></span></a><a href="#vacina" className="ecosystem-card featured"><div className="icon-box"><Fingerprint/></div><span className="card-number">02 / IDENTIFICAR</span><h3>{vellar.vaccineName}</h3><p>Identificação exclusiva e selos com tecnologia VOID para reconhecer o veículo, seus componentes e sinais de violação.</p><span className="card-link">Inteligência contra o furto <ArrowUpRight size={18}/></span></a><a href="#consulta" className="ecosystem-card"><div className="icon-box"><QrCode/></div><span className="card-number">03 / CONSULTAR</span><h3>{vellar.consultationName}</h3><p>Consulte a identificação e a situação cadastral do veículo pelo QR Code.</p><span className="card-link">Transparência em cada consulta <ArrowUpRight size={18}/></span></a></div></section>
    <section id="interesse" className="section lead-section">
      <div className="container">
        <div className="lead-heading">
          <span className="eyebrow"><span className="tiny-line"/> COTAÇÃO ONLINE</span>
          <h2>Inicie sua <span>cotação</span></h2>
          <p>Informe os dados do seu veículo e receba uma proposta de proteção adequada à sua mobilidade.</p>
        </div>
        <div className="lead-card">
          {leadStatus === 'success' ? <div className="lead-success" role="status"><div className="lead-success-icon"><Check size={28}/></div><span className="eyebrow">CONCLUÍDO</span><h3>Solicitação recebida, {lead.name.split(' ')[0] || 'tudo certo'}.</h3><p>Nossa equipe poderá entrar em contato pelo WhatsApp informado para apresentar as opções de proteção.</p><div className="lead-summary-chips"><span>{lead.vehicleType}</span><span>{[lead.brand, lead.model].filter(Boolean).join(' ')}</span><span>{lead.city}</span></div></div> : <div className="lead-wizard">
            <div className="lead-wizard-head"><button type="button" onClick={goBackLead} disabled={leadStep === 0} className="lead-back"><ArrowLeft size={13}/> Voltar</button><span>{leadStep === 6 ? 'Etapa 7 de 7' : `Etapa ${leadStep + 1} de 7`}</span></div>
            <div className="lead-progress"><span style={{ width: `${((leadStep + 1) / 7) * 100}%` }}/></div>
            <div className="lead-summary-chips">{[lead.vehicleType, lead.brand, lead.year, lead.city].filter(Boolean).map(item => <span key={item}><Check size={11}/>{item}</span>)}</div>
            <div className="lead-step-content" key={leadStep} data-direction={leadDirection}>
              {leadStep === 0 && <><h3>Qual veículo você deseja proteger?</h3><div className="lead-options">{[{ label: 'Moto elétrica', type: 'moto' as const }, { label: 'Scooter elétrica', type: 'scooter' as const }, { label: 'E-bike', type: 'ebike' as const }, { label: 'Outro autopropelido', type: 'other' as const }].map(({ label, type }) => <button type="button" key={label} className="lead-option" onClick={() => advanceLead(label)}>{type === 'other' ? <CircleHelp className="lead-option-icon" size={28} strokeWidth={1.8}/> : <span className="lead-option-icon"><VehicleTypeIcon type={type}/></span>}<span className="lead-option-label">{label}</span></button>)}</div></>}
              {leadStep > 0 && <form className="lead-text-step" onSubmit={handleLeadStep}>
                <h3>{['', 'Qual a marca e o modelo do seu veículo?', 'Qual o ano do veículo?', 'Em qual cidade você utiliza o veículo?', 'Como podemos te chamar?', 'Qual seu WhatsApp?', 'Qual seu melhor e-mail?'][leadStep]}</h3>
                {leadStep === 5 && <p>O retorno da solicitação será feito por este número.</p>}
                {leadStep === 1 && <>
                  <label className="lead-field-label">Marca<select required value={lead.brand} onChange={event => { updateLead('brand', event.target.value); updateLead('model', ''); setCustomVehicle(event.target.value === 'Outra marca'); }}><option value="">Selecione a marca</option>{brands.map(brand => <option key={brand} value={brand}>{brand}</option>)}<option value="Outra marca">Outra marca</option></select></label>
                  {customVehicle ? <input required autoFocus value={lead.brand} onChange={event => updateLead('brand', event.target.value)} placeholder="Digite a marca do veículo"/> : <label className="lead-field-label">Modelo<select required value={lead.model} onChange={event => updateLead('model', event.target.value)} disabled={!lead.brand}><option value="">Selecione o modelo</option>{(vehicleModels[lead.brand] || ['Outro modelo']).map(model => <option key={model} value={model}>{model}</option>)}<option value="Outro modelo">Outro modelo</option></select></label>}
                </>}
                {leadStep === 2 && <label className="lead-field-label">Ano<select required value={lead.year} onChange={event => updateLead('year', event.target.value)}><option value="">Selecione o ano</option>{years.map(year => <option key={year} value={year}>{year}</option>)}</select></label>}
                {leadStep === 3 && <label className="lead-field-label">Cidade / UF<input autoFocus required list="vellar-municipalities" value={lead.city} onChange={event => updateLead('city', event.target.value)} placeholder="Digite para buscar sua cidade"/><datalist id="vellar-municipalities">{municipalities.map(city => <option key={city.name + city.state} value={city.name + ' - ' + city.state}/>)}</datalist><small>{municipalities.length ? 'Digite o nome e selecione sua cidade.' : 'Digite sua cidade e UF.'}</small></label>}
                {![1,2,3].includes(leadStep) && <input autoFocus required type={leadStep === 5 ? 'tel' : leadStep === 6 ? 'email' : 'text'} autoComplete={leadStep === 4 ? 'name' : leadStep === 5 ? 'tel' : leadStep === 6 ? 'email' : 'off'} value={leadInputValue} onChange={event => updateLead(leadField, event.target.value)} placeholder={['','','','','Seu nome completo','(11) 99999-9999','voce@email.com'][leadStep]}/>}
                {leadStep === 6 && <label className="lead-consent"><input type="checkbox" checked={lead.consent} onChange={event => updateLead('consent', event.target.checked)}/><span>Autorizo a Vellar a utilizar meus dados para analisar esta solicitação e entrar em contato, conforme a legislação de proteção de dados.</span></label>}
                {leadError && <p className="lead-error" role="alert">{leadError}</p>}
                <button type="submit" className="button lead-next" disabled={leadStatus === 'sending' || (leadStep === 6 && !lead.consent)}>{leadStep === 6 ? (leadStatus === 'sending' ? 'Enviando...' : 'Enviar solicitação') : 'Continuar'} <ArrowRight size={16}/></button>
              </form>}
            </div>
            {leadError && leadStep === 0 && <p className="lead-error" role="alert">{leadError}</p>}
            <p className="lead-privacy">Seus dados são utilizados apenas para retorno desta solicitação.</p>
          </div>}
        </div>
      </div>
    </section>
    <section id="vacina" className="feature-section"><div className="container split-layout"><div className="feature-copy"><span className="eyebrow"><Fingerprint size={15}/> {vellar.vaccineName}</span><span className="included-label"><Check size={11}/> INCLUSO NO VELLAR PROTECT+</span><h2>Seu veículo tem valor.<br/>Agora, tem <span>identidade.</span></h2><p>Uma camada adicional de segurança que combina identificação e controle. Os selos com tecnologia VOID evidenciam tentativas de remoção, enquanto um código exclusivo vincula o veículo aos componentes identificados.</p><ul className="feature-list"><li><CircleCheck/>Código interno exclusivo para vincular o veículo ao chassi e à bateria</li><li><CircleCheck/>Selos com tecnologia VOID que deixam evidências em caso de tentativa de remoção</li><li><CircleCheck/>Presença visual que reforça a identificação e acrescenta uma camada de dissuasão</li><li><CircleCheck/>QR Code para consultar a identificação e a situação cadastral do veículo</li></ul><a href="#como-funciona" className="outlined-button">Conheça a Vacina Antifurto <ArrowUpRight size={16}/></a><span className="feature-note"><Shield size={13}/>Identificação, rastreabilidade e evidências visuais de violação em uma camada adicional de segurança.</span></div><VaccineVisual/></div></section>
    <section id="consulta" className="section container split-layout consultation-section"><PhoneVisual/><div className="feature-copy"><span className="eyebrow"><ScanLine size={15}/> {vellar.consultationName}</span><span className="included-label"><Check size={11}/> INCLUSO NO VELLAR PROTECT+</span><h2>A informação certa.<br/>Na palma <span>da mão.</span></h2><p>Com o QR Code, qualquer pessoa pode consultar a identificação e a situação cadastral do veículo.</p><div className="consultation-features"><div><QrCode/><span><strong>Consulta pública</strong>Qualquer pessoa pode consultar as informações públicas do cadastro.</span></div><div><ShieldCheck/><span><strong>Histórico que importa</strong>Consulte se há registro de furto ou roubo.</span></div><div><Fingerprint/><span><strong>Identidade verificável</strong>Confira se a identificação corresponde ao cadastro.</span></div></div><a className="outlined-button" href="/consulta">Acessar consulta <ArrowUpRight size={16}/></a></div></section>

    <section id="como-funciona" className="section container steps-section"><div className="section-heading centered"><span className="eyebrow"><span className="tiny-line"/> SIMPLES DO INÍCIO AO DESTINO</span><h2>Seu próximo passo é mais seguro.</h2><p>Veja como funciona a adesão, do cadastro à ativação da proteção.</p></div><div className="steps">{steps.map(([title, text], i) => <div className="step" key={title}><div className="step-circle">{i === 4 ? <Check size={24}/> : String(i + 1).padStart(2, '0')}</div><h3>{title}</h3><p>{text}</p></div>)}</div></section>
    <section id="sobre" className="about-section">
      <div className="container about-layout">
        <div className="about-copy">
          <span className="eyebrow"><span className="tiny-line"/> SOBRE A VELLAR</span>
          <h2>A mobilidade evoluiu.<br/><span>A proteção também.</span></h2>
          <p className="about-lead">A Vellar nasceu para acompanhar uma nova forma de se movimentar.</p>
          <p>Os veículos elétricos estão transformando a mobilidade, mas também trazem necessidades próprias de identificação, proteção e controle. Foi pensando nessa realidade que criamos soluções voltadas a quem utiliza, comercializa e cuida desses veículos.</p>
          <p>Reunimos tecnologia, segurança e praticidade para tornar essa experiência mais confiável — do reconhecimento do veículo à proteção dos seus componentes.</p>
          <span className="about-signature">Vellar. Tecnologia e proteção para uma nova mobilidade.</span>
        </div>
        <div className="about-pillars" aria-label="Pilares da Vellar">
          <article className="about-pillar"><span>01</span><div><h3>Especialização</h3><p>Soluções desenvolvidas para as necessidades da mobilidade elétrica.</p></div></article>
          <article className="about-pillar"><span>02</span><div><h3>Tecnologia</h3><p>Identificação e controle com recursos pensados para o dia a dia.</p></div></article>
          <article className="about-pillar"><span>03</span><div><h3>Confiança</h3><p>Mais clareza e segurança para proprietários, lojistas e parceiros.</p></div></article>
        </div>
      </div>
    </section>
    <section className="difference-section"><div className="container difference-inner"><div><span className="eyebrow">INTELIGENTE POR NATUREZA</span><h2>Proteção para você seguir sua rotina com mais tranquilidade.</h2></div><div className="difference-items">{[{icon: ShieldCheck, text: 'Proteção patrimonial'}, {icon: Fingerprint, text: 'Identificação inteligente'}, {icon: ScanLine, text: 'Consulta pública'}, {icon: Battery, text: 'Cuidado com os componentes'}, {icon: Truck, text: 'Assistência no caminho'}].map(({icon: Icon, text}) => <span key={text}><Icon size={18}/>{text}</span>)}</div></div></section>
    <section id="duvidas" className="section container faq-section"><div className="section-heading"><span className="eyebrow"><span className="tiny-line"/> SEM COMPLICAÇÃO</span><h2>Boas perguntas.<br/>Respostas claras.</h2><p>Tire suas dúvidas antes de solicitar a proteção.</p><button className="text-link" onClick={contact}>Fale com a Vellar <ArrowUpRight size={16}/></button></div><Accordion type="single" collapsible className="faq-list">{faqs.map((faq, i) => <AccordionItem key={faq.question} value={String(i)}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent>{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></section>
    <section className="final-section container"><div className="final-glow"/><span className="eyebrow"><Sparkles size={15}/> SEU FUTURO MERECE PROTEÇÃO</span><h2>Vá mais longe.<br/><span>A gente cuida do caminho.</span></h2><p>Cuide do seu veículo para aproveitar cada trajeto com mais tranquilidade.</p><button className="button" onClick={contact}>Quero fazer parte da Vellar <ArrowUpRight size={18}/></button><div className="final-small"><ShieldCheck size={14}/>Seu veículo. Sua liberdade. Nossa proteção.</div></section>
    <footer className="container footer"><div className="footer-top"><div><a href="#inicio" aria-label="Vellar — voltar ao início"><Brand/></a><p>Proteção para mobilidade elétrica.<br/>Informação clara e atendimento próximo.</p></div><div><span className="footer-label">ECOSSISTEMA</span><a href="#protecao"><ProtectPlus/></a><a href="#vacina">{vellar.vaccineName}</a><a href="#consulta">{vellar.consultationName}</a></div><div><span className="footer-label">EXPLORE</span><a href="#como-funciona">Como funciona</a><a href="#duvidas">Perguntas frequentes</a><button onClick={() => setModal('conditions')}>Condições e regras</button></div><div><span className="footer-label">VAMOS CONVERSAR</span><button className="footer-contact" onClick={contact}>WhatsApp comercial <ArrowUpRight size={16}/></button><span className="footer-note">Seu próximo destino começa aqui.</span></div></div><div className="footer-bottom"><span>© 2026 Vellar. Todos os direitos reservados.</span><span>FEITA PARA QUEM ESCOLHE A MOBILIDADE ELÉTRICA <Zap size={12}/></span></div></footer>
    {vellar.whatsapp && <div className="whatsapp-float-wrap"><span className={showWhatsappHint ? 'whatsapp-hint is-visible' : 'whatsapp-hint'} role="status" aria-hidden={!showWhatsappHint}>Faça sua cotação agora</span><a className="whatsapp-float" href={`https://wa.me/${vellar.whatsapp}?text=${encodeURIComponent('Olá! Quero conhecer a proteção Vellar para meu veículo elétrico.')}`} target="_blank" rel="noopener noreferrer" aria-label="Falar com a Vellar pelo WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3.2A12.72 12.72 0 0 0 5.1 22.42L3.3 28.8l6.54-1.72A12.8 12.8 0 1 0 16.04 3.2Zm0 23.3c-2 0-3.96-.54-5.66-1.57l-.4-.24-3.88 1.02 1.04-3.78-.26-.4a10.54 10.54 0 1 1 9.16 4.97Zm5.78-7.9c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.52-.16-.74.16-.22.33-.84 1.05-1.03 1.27-.19.22-.38.25-.7.08-.33-.16-1.38-.51-2.63-1.63-.97-.86-1.63-1.92-1.82-2.25-.19-.32-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.43-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.7s1.17 3.13 1.33 3.35c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.87.69.79.25 1.5.22 2.06.13.63-.1 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.63-.38Z"/></svg><span>Fale conosco</span></a></div>}
    <Dialog open={modal !== null} onOpenChange={open => { if (!open) setModal(null); }}><DialogContent className="vellar-dialog"><DialogHeader><div className="dialog-icon">{modal === 'consultation' ? <ScanLine/> : <ShieldCheck/>}</div><DialogTitle>{modal === 'contact' ? 'Seu próximo passo começa aqui.' : modal === 'consultation' ? 'Uma consulta. Mais confiança.' : 'Condições e regras de proteção'}</DialogTitle><DialogDescription>{modal === 'contact' ? 'O atendimento será feito pelo WhatsApp comercial da Vellar. O canal oficial está em configuração e será disponibilizado aqui.' : modal === 'consultation' ? 'Conheça o Vellar ID. Esta apresentação é demonstrativa e não consulta veículos reais.' : 'As coberturas estão sujeitas às condições de adesão e à elegibilidade do veículo. Os documentos oficiais devem ser fornecidos pela Vellar antes da contratação.'}</DialogDescription></DialogHeader>{modal === 'consultation' ? <><div className="demo-info"><span><Fingerprint size={18}/>Identificação do veículo</span><span><ShieldCheck size={18}/>Situação cadastral e ocorrências</span><span><QrCode size={18}/>Acesso pela leitura do QR Code</span></div><p className="dialog-note">Nenhum dado pessoal ou registro real é exibido neste site.</p></> : modal === 'conditions' ? <div className="demo-info"><p><strong>Guincho 24 horas</strong><br/>Até duas utilizações anuais, conforme os limites e a abrangência contratados.</p><p><strong>Ativação</strong><br/>Após as etapas de adesão, instalação e validação da vistoria digital.</p><p><strong>Documentação oficial</strong><br/>Consulte regras, exclusões, limites e componentes elegíveis com a equipe Vellar.</p></div> : <a href="#duvidas" className="outlined-button" onClick={() => setModal(null)}>Tirar dúvidas sobre a proteção <ChevronRight size={16}/></a>}</DialogContent></Dialog>
  </main>;
}
