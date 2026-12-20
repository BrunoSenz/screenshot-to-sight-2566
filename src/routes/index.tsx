import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Battery, Check, CheckCheck, ChevronRight, CircleCheck, Fingerprint, LogIn, Menu, Pause, Play, QrCode, ScanLine, Shield, ShieldCheck, Sparkles, Truck, X, Zap } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Brand, PhoneVisual, VaccineVisual } from '@/components/vellar-visuals';
import { brands, faqs, vellar } from '@/components/vellar-content';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'VELLAR | Proteção inteligente para mobilidade elétrica' },
    { name: 'description', content: 'Proteção para motos elétricas, scooters e e-bikes. Conheça as soluções da VELLAR para cuidar do seu veículo e dos seus componentes.' },
    { property: 'og:title', content: 'VELLAR — Sua liberdade. Nossa proteção.' },
    { property: 'og:description', content: 'Proteção para sua moto elétrica, scooter ou e-bike. Conheça a VELLAR.' },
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
          _subject: `Novo interessado em proteção VELLAR — ${lead.name}`,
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
    if (vellar.whatsapp) window.open(`https://wa.me/${vellar.whatsapp}?text=${encodeURIComponent('Olá! Quero conhecer a proteção VELLAR para meu veículo elétrico.')}`, '_blank', 'noopener,noreferrer');
    else setModal('contact');
  };
  return <main>
    <header className="floating-nav"><a href="#inicio" aria-label="VELLAR — início"><Brand/></a><nav aria-label="Navegação principal" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>{[['#protecao', 'Proteção'], ['#vacina', 'Vacina Antifurto'], ['#consulta', 'VELLAR Consulta'], ['#como-funciona', 'Como funciona']].map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a href="/associados" className="nav-member-link" onClick={() => setMenuOpen(false)}><LogIn size={15}/> Área do associado</a></nav><button className="button nav-cta" onClick={contact}>Proteja seu veículo <ArrowUpRight size={15}/></button><button className="menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></header>
    <section id="inicio" className="hero"><picture className="hero-picture"><source media="(max-width: 600px)" srcSet="/images/hero-moto-mobile.jpeg"/><img className="hero-image" src="/images/hero-moto.jpeg" alt="Moto elétrica robusta preta em um estúdio com iluminação verde" fetchPriority="high"/></picture><div className="hero-shade"/><div className="hero-content container"><span className="eyebrow hero-eyebrow"><span className="status-dot"/> PROTEÇÃO PARA SUA MOBILIDADE ELÉTRICA</span><h1>Sua liberdade.<br/>Nossa <span>proteção.</span></h1><p>Sua moto elétrica faz parte da sua rotina.<br/>Proteja seu veículo e siga com mais tranquilidade.</p><div className="hero-actions"><button className="button" onClick={contact}>Quero proteger meu veículo <ArrowUpRight size={18}/></button><a href="#ecossistema" className="text-link">Conheça a VELLAR <ArrowRight size={16}/></a></div><div className="hero-proof"><ShieldCheck size={16}/><span>Proteção para seu veículo</span><span className="proof-divider"/><Fingerprint size={16}/><span>Identificação antifurto</span></div></div><div className="hero-vehicle-label"><span className="status-dot"/><div>MOBILIDADE ELÉTRICA<strong>Seu próximo destino. Mais seguro.</strong></div></div><div className="hero-bottom container"><span>Sua mobilidade é elétrica. Sua proteção também pode ser.</span><a href="#ecossistema" aria-label="Explorar o ecossistema VELLAR"><ArrowDown size={18}/></a><span>MAIS TRANQUILIDADE NO SEU DIA A DIA</span></div></section>
    <section className="brands-section" aria-label="Marcas compatíveis"><div className="container brands-heading"><span>PROTEÇÃO QUE ACOMPANHA SUA ESCOLHA</span>{hydrated && <button className="carousel-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reproduzir carrossel de marcas' : 'Pausar carrossel de marcas'}>{paused ? <Play size={12}/> : <Pause size={12}/>}</button>}</div><div className="marquee"><div className={`marquee-track ${paused ? 'is-paused' : ''}`}>{[0, 1].map(copy => <div className="brand-set" key={copy} aria-hidden={copy === 1}>{brands.map((brand, i) => <span className={`manufacturer manufacturer-${i % 4}`} key={brand}>{brand}</span>)}</div>)}</div></div><p>Para motos elétricas, scooters, e-bikes e outros autopropelidos.</p></section>
    <section id="ecossistema" className="section ecosystem container"><div className="section-heading centered"><span className="eyebrow"><span className="tiny-line"/> MUITO ALÉM DA PROTEÇÃO</span><h2>Três soluções.<br className="mobile-break"/> Uma só tranquilidade.</h2><p>Soluções para proteger seu veículo, ajudar a prevenir furtos<br className="desktop-break"/> e consultar as informações de identificação.</p></div><div className="ecosystem-grid"><a href="#protecao" className="ecosystem-card"><div className="icon-box"><ShieldCheck/></div><span className="card-number">01 / PROTEGER</span><h3>{vellar.protectionName}</h3><p>Proteção para sua moto elétrica, scooter ou e-bike.</p><span className="card-link">Mais segurança no caminho <ArrowUpRight size={18}/></span></a><a href="#vacina" className="ecosystem-card featured"><div className="icon-box"><Fingerprint/></div><span className="card-number">02 / IDENTIFICAR</span><h3>{vellar.vaccineName}</h3><p>Identificadores e selos que ajudam a reconhecer seu veículo e seus componentes.</p><span className="card-link">Inteligência contra o furto <ArrowUpRight size={18}/></span></a><a href="#consulta" className="ecosystem-card"><div className="icon-box"><QrCode/></div><span className="card-number">03 / CONSULTAR</span><h3>{vellar.consultationName}</h3><p>Consulte a identificação e a situação cadastral do veículo pelo QR Code.</p><span className="card-link">Transparência em cada consulta <ArrowUpRight size={18}/></span></a></div></section>
    <section id="interesse" className="section lead-section">
      <div className="container">
        <div className="lead-heading">
          <span className="eyebrow"><span className="tiny-line"/> DIAGNÓSTICO INICIAL</span>
          <h2>Inicie sua <span>análise</span></h2>
          <p>Responda algumas perguntas para nossa equipe conhecer seu veículo e apresentar as opções disponíveis.</p>
        </div>
        <div className="lead-card">
          {leadStatus === 'success' ? <div className="lead-success" role="status"><div className="lead-success-icon"><Check size={28}/></div><span className="eyebrow">CONCLUÍDO</span><h3>Solicitação recebida, {lead.name.split(' ')[0] || 'tudo certo'}.</h3><p>Nossa equipe poderá entrar em contato pelo WhatsApp informado para apresentar as opções de proteção.</p><div className="lead-summary-chips"><span>{lead.vehicleType}</span><span>{[lead.brand, lead.model].filter(Boolean).join(' ')}</span><span>{lead.city}</span></div></div> : <div className="lead-wizard">
            <div className="lead-wizard-head"><button type="button" onClick={goBackLead} disabled={leadStep === 0} className="lead-back"><ArrowLeft size={13}/> Voltar</button><span>{leadStep === 6 ? 'Etapa 7 de 7' : `Etapa ${leadStep + 1} de 7`}</span></div>
            <div className="lead-progress"><span style={{ width: `${((leadStep + 1) / 7) * 100}%` }}/></div>
            <div className="lead-summary-chips">{[lead.vehicleType, lead.brand, lead.year, lead.city].filter(Boolean).map(item => <span key={item}><Check size={11}/>{item}</span>)}</div>
            <div className="lead-step-content" key={leadStep} data-direction={leadDirection}>
              {leadStep === 0 && <><h3>Qual veículo você deseja proteger?</h3><div className="lead-options">{['Moto elétrica', 'Scooter elétrica', 'E-bike', 'Outro autopropelido'].map(option => <button type="button" key={option} className="lead-option" onClick={() => advanceLead(option)}><span>{option}</span><ArrowRight size={16}/></button>)}</div></>}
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
                {leadStep === 6 && <label className="lead-consent"><input type="checkbox" checked={lead.consent} onChange={event => updateLead('consent', event.target.checked)}/><span>Autorizo a VELLAR a utilizar meus dados para analisar esta solicitação e entrar em contato, conforme a legislação de proteção de dados.</span></label>}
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
    <section id="vacina" className="feature-section"><div className="container split-layout"><div className="feature-copy"><span className="eyebrow"><Fingerprint size={15}/> {vellar.vaccineName.toUpperCase()}</span><h2>Seu veículo tem valor.<br/>Agora, tem <span>identidade.</span></h2><p>A Vacina Antifurto ajuda a identificar seu veículo e seus componentes, com recursos que contribuem para a prevenção e o controle.</p><ul className="feature-list"><li><CircleCheck/>Identificadores exclusivos para seu veículo e componentes</li><li><CircleCheck/>Selos que ajudam a identificar sinais de violação</li><li><CircleCheck/>QR Code para consultar a identificação do veículo</li></ul><a href="#como-funciona" className="outlined-button">Conheça a Vacina Antifurto <ArrowUpRight size={16}/></a><span className="feature-note"><Shield size={13}/>Mais informações para reconhecer e identificar seu veículo.</span></div><VaccineVisual/></div></section>
    <section id="consulta" className="section container split-layout consultation-section"><PhoneVisual/><div className="feature-copy"><span className="eyebrow"><ScanLine size={15}/> {vellar.consultationName.toUpperCase()}</span><h2>A informação certa.<br/>Na palma <span>da mão.</span></h2><p>Com o QR Code, qualquer pessoa pode consultar a identificação e a situação cadastral do veículo.</p><div className="consultation-features"><div><QrCode/><span><strong>Consulta pública</strong>Qualquer pessoa pode consultar as informações públicas do cadastro.</span></div><div><ShieldCheck/><span><strong>Histórico que importa</strong>Consulte se há registro de furto ou roubo.</span></div><div><Fingerprint/><span><strong>Identidade verificável</strong>Confira se a identificação corresponde ao cadastro.</span></div></div><button className="outlined-button" onClick={() => setModal('consultation')}>Conheça a experiência de consulta <ArrowUpRight size={16}/></button></div></section>
    <section id="protecao" className="section coverage-section"><div className="container"><div className="section-heading"><span className="eyebrow"><span className="tiny-line"/> {vellar.protectionName.toUpperCase()}</span><div className="heading-row"><h2>Mais proteção.<br/>Menos preocupações.</h2><p>Veja as situações atendidas e os serviços disponíveis<br className="desktop-break"/> para sua rotina.</p></div></div><div className="coverage-grid">{coverage.map(({icon: Icon, title, text}) => <article className="coverage-card" key={title}><Icon size={28}/><h3>{title}</h3><p>{text}</p></article>)}</div><div className="coverage-bottom"><span><CheckCheck size={15}/>Proteção para o veículo. Cuidado com seus componentes.</span><button onClick={() => setModal('conditions')}>Consultar condições e regras <ArrowUpRight size={14}/></button></div></div></section>
    <section className="national-section" aria-labelledby="national-title">
      <div className="container national-layout">
        <div className="national-heading">
          <span className="eyebrow"><span className="tiny-line"/> ABRANGÊNCIA NACIONAL</span>
          <h2 id="national-title">A VELLAR em<br/><span>todo o Brasil.</span></h2>
          <p>Mobilidade elétrica não tem fronteiras. Consulte a disponibilidade da proteção na sua região.</p>
        </div>
        <div className="national-map" role="img" aria-label="Ilustração do mapa do Brasil com pontos de referência distribuídos pelas unidades federativas">
          <svg className="brazil-outline" viewBox="0 0 48 48" aria-hidden="true">
            <path className="brazil-shape" d="M19.1 5.22L22.48 5.22C22.56 5.22 22.65 5.2 22.72 5.18L27.14 3.8C27.49 3.69 27.88 3.83 28.07 4.15L29.22 6.04C29.3 6.18 29.43 6.3 29.58 6.36L45 13.23C45.33 13.38 45.52 13.73 45.47 14.09L44.88 18.1C44.85 18.28 44.77 18.45 44.64 18.57L41.63 21.43C41.52 21.53 41.45 21.66 41.41 21.81L38.36 33.15C38.3 33.4 38.11 33.6 37.87 33.69L31.07 36.24C30.76 36.36 30.55 36.66 30.55 36.99L30.55 39.82C30.55 39.97 30.51 40.12 30.43 40.24L27.23 45.49C26.99 45.89 26.46 46 26.08 45.73L21.93 42.81C21.59 42.56 21.49 42.1 21.7 41.74L24.23 37.5C24.41 37.2 24.37 36.82 24.14 36.56L20.28 32.2C20.17 32.09 20.11 31.94 20.08 31.78L19.28 25.98C19.25 25.79 19.15 25.61 19.01 25.48L11.41 18.95C11.23 18.79 10.99 18.72 10.76 18.76L6.76 19.43C6.48 19.48 6.2 19.37 6.02 19.17L2.78 15.49C2.48 15.14 2.53 14.61 2.89 14.32L6.09 11.81C6.24 11.7 6.34 11.54 6.38 11.36L7.07 8.46C7.1 8.33 7.1 8.13 7.07 8.08L6.65 6.39C6.55 6 6.76 5.59 7.14 5.44L8.6 4.89C8.95 4.75 9.35 4.88 9.56 5.2L9.84 5.63C10.07 5.98 10.53 6.1 10.9 5.89L13.08 4.68C13.43 4.48 13.59 4.05 13.43 3.68C13.24 3.19 13.55 2.66 14.07 2.58L17.55 2.08C18.08 2 18.53 2.44 18.47 2.97L18.3 4.31C18.24 4.79 18.62 5.22 19.1 5.22Z"/>
            {[[14,8],[22,7],[12,14],[20,13],[28,12],[34,15],[39,17],[31,18],[25,20],[17,20],[9,19],[13,24],[21,24],[29,24],[36,23],[40,21],[33,28],[27,29],[22,31],[30,33],[36,32],[26,36],[32,37],[27,41],[23,39],[20,35],[17,29]] .map(([x,y],i) => <g className="map-target" key={i} transform={`translate(${x} ${y})`}><circle r="1.15"/><circle className="target-core" r=".34"/></g>)}
          </svg>
        </div>
      </div>
    </section>
    <section id="como-funciona" className="section container steps-section"><div className="section-heading centered"><span className="eyebrow"><span className="tiny-line"/> SIMPLES DO INÍCIO AO DESTINO</span><h2>Seu próximo passo é mais seguro.</h2><p>Veja como funciona a adesão, do cadastro à ativação da proteção.</p></div><div className="steps">{steps.map(([title, text], i) => <div className="step" key={title}><div className="step-circle">{i === 4 ? <Check size={24}/> : String(i + 1).padStart(2, '0')}</div><h3>{title}</h3><p>{text}</p></div>)}</div></section>
    <section className="difference-section"><div className="container difference-inner"><div><span className="eyebrow">INTELIGENTE POR NATUREZA</span><h2>Proteção para você seguir sua rotina com mais tranquilidade.</h2></div><div className="difference-items">{[{icon: ShieldCheck, text: 'Proteção patrimonial'}, {icon: Fingerprint, text: 'Identificação inteligente'}, {icon: ScanLine, text: 'Consulta pública'}, {icon: Battery, text: 'Cuidado com os componentes'}, {icon: Truck, text: 'Assistência no caminho'}].map(({icon: Icon, text}) => <span key={text}><Icon size={18}/>{text}</span>)}</div></div></section>
    <section id="duvidas" className="section container faq-section"><div className="section-heading"><span className="eyebrow"><span className="tiny-line"/> SEM COMPLICAÇÃO</span><h2>Boas perguntas.<br/>Respostas claras.</h2><p>Tire suas dúvidas antes de solicitar a proteção.</p><button className="text-link" onClick={contact}>Fale com a VELLAR <ArrowUpRight size={16}/></button></div><Accordion type="single" collapsible className="faq-list">{faqs.map((faq, i) => <AccordionItem key={faq.question} value={String(i)}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent>{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></section>
    <section className="final-section container"><div className="final-glow"/><span className="eyebrow"><Sparkles size={15}/> SEU FUTURO MERECE PROTEÇÃO</span><h2>Vá mais longe.<br/><span>A gente cuida do caminho.</span></h2><p>Cuide do seu veículo para aproveitar cada trajeto com mais tranquilidade.</p><button className="button" onClick={contact}>Quero fazer parte da VELLAR <ArrowUpRight size={18}/></button><div className="final-small"><ShieldCheck size={14}/>Seu veículo. Sua liberdade. Nossa proteção.</div></section>
    <footer className="container footer"><div className="footer-top"><div><a href="#inicio" aria-label="VELLAR — voltar ao início"><Brand/></a><p>Proteção para mobilidade elétrica.<br/>Informação clara e atendimento próximo.</p></div><div><span className="footer-label">ECOSSISTEMA</span><a href="#protecao">{vellar.protectionName}</a><a href="#vacina">{vellar.vaccineName}</a><a href="#consulta">{vellar.consultationName}</a></div><div><span className="footer-label">EXPLORE</span><a href="#como-funciona">Como funciona</a><a href="#duvidas">Perguntas frequentes</a><button onClick={() => setModal('conditions')}>Condições e regras</button></div><div><span className="footer-label">VAMOS CONVERSAR</span><button className="footer-contact" onClick={contact}>WhatsApp comercial <ArrowUpRight size={16}/></button><span className="footer-note">Seu próximo destino começa aqui.</span></div></div><div className="footer-bottom"><span>© 2026 VELLAR. Todos os direitos reservados.</span><span>FEITA PARA QUEM ESCOLHE A MOBILIDADE ELÉTRICA <Zap size={12}/></span></div></footer>
    {vellar.whatsapp && <div className="whatsapp-float-wrap"><span className={showWhatsappHint ? 'whatsapp-hint is-visible' : 'whatsapp-hint'} role="status" aria-hidden={!showWhatsappHint}>Faça sua cotação agora</span><a className="whatsapp-float" href={`https://wa.me/${vellar.whatsapp}?text=${encodeURIComponent('Olá! Quero conhecer a proteção VELLAR para meu veículo elétrico.')}`} target="_blank" rel="noopener noreferrer" aria-label="Falar com a VELLAR pelo WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3.2A12.72 12.72 0 0 0 5.1 22.42L3.3 28.8l6.54-1.72A12.8 12.8 0 1 0 16.04 3.2Zm0 23.3c-2 0-3.96-.54-5.66-1.57l-.4-.24-3.88 1.02 1.04-3.78-.26-.4a10.54 10.54 0 1 1 9.16 4.97Zm5.78-7.9c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.52-.16-.74.16-.22.33-.84 1.05-1.03 1.27-.19.22-.38.25-.7.08-.33-.16-1.38-.51-2.63-1.63-.97-.86-1.63-1.92-1.82-2.25-.19-.32-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.43-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.7s1.17 3.13 1.33 3.35c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.87.69.79.25 1.5.22 2.06.13.63-.1 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.63-.38Z"/></svg><span>Fale conosco</span></a></div>}
    <Dialog open={modal !== null} onOpenChange={open => { if (!open) setModal(null); }}><DialogContent className="vellar-dialog"><DialogHeader><div className="dialog-icon">{modal === 'consultation' ? <ScanLine/> : <ShieldCheck/>}</div><DialogTitle>{modal === 'contact' ? 'Seu próximo passo começa aqui.' : modal === 'consultation' ? 'Uma consulta. Mais confiança.' : 'Condições e regras de proteção'}</DialogTitle><DialogDescription>{modal === 'contact' ? 'O atendimento será feito pelo WhatsApp comercial da VELLAR. O canal oficial está em configuração e será disponibilizado aqui.' : modal === 'consultation' ? 'Conheça a proposta da VELLAR Consulta. Esta apresentação é demonstrativa e não consulta veículos reais.' : 'As coberturas estão sujeitas às condições de adesão e à elegibilidade do veículo. Os documentos oficiais devem ser fornecidos pela VELLAR antes da contratação.'}</DialogDescription></DialogHeader>{modal === 'consultation' ? <><div className="demo-info"><span><Fingerprint size={18}/>Identificação do veículo</span><span><ShieldCheck size={18}/>Situação cadastral e ocorrências</span><span><QrCode size={18}/>Acesso pela leitura do QR Code</span></div><p className="dialog-note">Nenhum dado pessoal ou registro real é exibido neste site.</p></> : modal === 'conditions' ? <div className="demo-info"><p><strong>Guincho 24 horas</strong><br/>Até duas utilizações anuais, conforme os limites e a abrangência contratados.</p><p><strong>Ativação</strong><br/>Após as etapas de adesão, instalação e validação da vistoria digital.</p><p><strong>Documentação oficial</strong><br/>Consulte regras, exclusões, limites e componentes elegíveis com a equipe VELLAR.</p></div> : <a href="#duvidas" className="outlined-button" onClick={() => setModal(null)}>Tirar dúvidas sobre a proteção <ChevronRight size={16}/></a>}</DialogContent></Dialog>
  </main>;
}
