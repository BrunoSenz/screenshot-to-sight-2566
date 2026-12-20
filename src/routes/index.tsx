import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Battery, Check, CheckCheck, ChevronRight, CircleCheck, Fingerprint, Menu, Pause, Play, QrCode, ScanLine, Shield, ShieldCheck, Sparkles, Truck, X, Zap } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Brand, PhoneVisual, VaccineVisual } from '@/components/vellar-visuals';
import { brands, faqs, vellar } from '@/components/vellar-content';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'VELLAR | Proteção inteligente para mobilidade elétrica' },
    { name: 'description', content: 'Proteção patrimonial, Vacina Antifurto e identificação inteligente. Conheça o ecossistema VELLAR para sua moto elétrica, scooter ou e-bike.' },
    { property: 'og:title', content: 'VELLAR — Sua liberdade. Nossa proteção.' },
    { property: 'og:description', content: 'Um ecossistema de proteção inteligente para quem move o futuro. Conheça a VELLAR.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Home,
});
const coverage = [
  { icon: ShieldCheck, title: 'Roubo e furto', text: 'Proteção para o patrimônio que acompanha você todos os dias.' },
  { icon: Battery, title: 'Furto da bateria', text: 'Cuidado com um dos componentes mais importantes do seu elétrico.' },
  { icon: Zap, title: 'Colisões e quedas', text: 'Mais tranquilidade diante dos imprevistos do caminho.' },
  { icon: Truck, title: 'Guincho 24 horas', text: 'Assistência quando você precisar. Até duas utilizações anuais.' },
];
const steps = [
  ['Adesão', 'Escolha a proteção para o seu veículo.'],
  ['Receba seu kit', 'Sua identificação antifurto chega até você.'],
  ['Instalação', 'Integre os identificadores ao veículo.'],
  ['Vistoria digital', 'Registre e valide as informações.'],
  ['Ativação', 'Tudo pronto para seguir com proteção.'],
];
function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [modal, setModal] = useState<'contact' | 'consultation' | 'conditions' | null>(null);
  const [leadStep, setLeadStep] = useState(0);
  const [leadStatus, setLeadStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [leadError, setLeadError] = useState('');
  const [lead, setLead] = useState({ vehicleType: '', brand: '', model: '', year: '', city: '', state: '', name: '', whatsapp: '', email: '', consent: false });
  const updateLead = (field: keyof typeof lead, value: string | boolean) => setLead(current => ({ ...current, [field]: value }));
  const nextLeadStep = () => {
    const valid = leadStep === 0 ? Boolean(lead.vehicleType)
      : leadStep === 1 ? Boolean(lead.brand.trim() && lead.model.trim() && lead.year.trim())
      : leadStep === 2 ? Boolean(lead.city.trim() && lead.state.trim())
      : leadStep === 3 ? Boolean(lead.name.trim() && lead.whatsapp.trim() && lead.email.trim() && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(lead.email))
      : true;
    if (!valid) { setLeadError('Preencha os campos obrigatórios para continuar.'); return; }
    setLeadError('');
    setLeadStep(step => Math.min(step + 1, 4));
  };
  const handleLeadSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!lead.consent) { setLeadError('É necessário autorizar o contato para enviar seus dados.'); return; }
    setLeadStatus('sending');
    setLeadError('');
    try {
      const response = await fetch('https://formsubmit.co/ajax/vellarbrasil@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Tipo_de_veiculo: lead.vehicleType,
          Marca: lead.brand,
          Modelo: lead.model,
          Ano: lead.year,
          Cidade: lead.city,
          Estado: lead.state,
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
      setLeadError(error instanceof Error ? error.message : 'Falha no envio. Tente novamente ou fale com a equipe pelo WhatsApp.');
    }
  };
  useEffect(() => { setHydrated(true); if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true); }, []);
  const contact = () => {
    if (vellar.whatsapp) window.open(`https://wa.me/${vellar.whatsapp}?text=${encodeURIComponent('Olá! Quero conhecer a proteção VELLAR para meu veículo elétrico.')}`, '_blank', 'noopener,noreferrer');
    else setModal('contact');
  };
  return <main>
    <header className="floating-nav"><a href="#inicio" aria-label="VELLAR — início"><Brand/></a><nav aria-label="Navegação principal" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>{[['#protecao', 'Proteção'], ['#vacina', 'Vacina Antifurto'], ['#consulta', 'VELLAR Consulta'], ['#como-funciona', 'Como funciona']].map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav><button className="button nav-cta" onClick={contact}>Proteja seu veículo <ArrowUpRight size={15}/></button><button className="menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></header>
    <section id="inicio" className="hero"><picture className="hero-picture"><source media="(max-width: 600px)" srcSet="/images/hero-moto-mobile.jpeg"/><img className="hero-image" src="/images/hero-moto.jpeg" alt="Moto elétrica robusta preta em um estúdio com iluminação verde" fetchPriority="high"/></picture><div className="hero-shade"/><div className="hero-content container"><span className="eyebrow hero-eyebrow"><span className="status-dot"/> PROTEÇÃO PARA QUEM MOVE O FUTURO</span><h1>Sua liberdade.<br/>Nossa <span>proteção.</span></h1><p>Você escolheu um novo jeito de se mover.<br/>Agora, escolha um novo jeito de se proteger.</p><div className="hero-actions"><button className="button" onClick={contact}>Quero proteger meu veículo <ArrowUpRight size={18}/></button><a href="#ecossistema" className="text-link">Conheça a VELLAR <ArrowRight size={16}/></a></div><div className="hero-proof"><ShieldCheck size={16}/><span>Proteção patrimonial</span><span className="proof-divider"/><Fingerprint size={16}/><span>Identificação inteligente</span></div></div><div className="hero-vehicle-label"><span className="status-dot"/><div>MOBILIDADE ELÉTRICA<strong>Seu próximo destino. Mais seguro.</strong></div></div><div className="hero-bottom container"><span>O futuro é elétrico. A proteção é VELLAR.</span><a href="#ecossistema" aria-label="Explorar o ecossistema VELLAR"><ArrowDown size={18}/></a><span>LIBERDADE COM TRANQUILIDADE</span></div></section>
    <section className="brands-section" aria-label="Marcas compatíveis"><div className="container brands-heading"><span>PROTEÇÃO QUE ACOMPANHA SUA ESCOLHA</span>{hydrated && <button className="carousel-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reproduzir carrossel de marcas' : 'Pausar carrossel de marcas'}>{paused ? <Play size={12}/> : <Pause size={12}/>}</button>}</div><div className="marquee"><div className={`marquee-track ${paused ? 'is-paused' : ''}`}>{[0, 1].map(copy => <div className="brand-set" key={copy} aria-hidden={copy === 1}>{brands.map((brand, i) => <span className={`manufacturer manufacturer-${i % 4}`} key={brand}>{brand}</span>)}</div>)}</div></div><p>Para motos elétricas, scooters, e-bikes e outros autopropelidos.</p></section>
    <section id="ecossistema" className="section ecosystem container"><div className="section-heading centered"><span className="eyebrow"><span className="tiny-line"/> MUITO ALÉM DA PROTEÇÃO</span><h2>Três soluções.<br className="mobile-break"/> Uma só tranquilidade.</h2><p>Um ecossistema inteligente para proteger seu veículo,<br className="desktop-break"/> identificar seu patrimônio e acompanhar você.</p></div><div className="ecosystem-grid"><a href="#protecao" className="ecosystem-card"><div className="icon-box"><ShieldCheck/></div><span className="card-number">01 / PROTEGER</span><h3>{vellar.protectionName}</h3><p>Proteção patrimonial pensada para a sua mobilidade elétrica.</p><span className="card-link">Mais segurança no caminho <ArrowUpRight size={18}/></span></a><a href="#vacina" className="ecosystem-card featured"><div className="icon-box"><Fingerprint/></div><span className="card-number">02 / IDENTIFICAR</span><h3>{vellar.vaccineName}</h3><p>Tecnologia que dá ao seu veículo uma identidade única e verificável.</p><span className="card-link">Inteligência contra o furto <ArrowUpRight size={18}/></span></a><a href="#consulta" className="ecosystem-card"><div className="icon-box"><QrCode/></div><span className="card-number">03 / CONSULTAR</span><h3>{vellar.consultationName}</h3><p>Identificação e situação cadastral acessíveis por um QR Code.</p><span className="card-link">Transparência em cada consulta <ArrowUpRight size={18}/></span></a></div></section>
    <section id="interesse" className="section lead-section">
      <div className="container lead-layout">
        <div className="lead-intro">
          <span className="eyebrow"><span className="tiny-line"/> FALE COM A VELLAR</span>
          <h2>Seu veículo merece uma proteção <span>à altura.</span></h2>
          <p>Conte um pouco sobre seu veículo. Nossa equipe analisa as informações e entra em contato para apresentar as opções disponíveis.</p>
          <div className="lead-assurance"><ShieldCheck size={18}/><span><strong>Atendimento consultivo</strong>Sem compromisso. Seus dados são usados apenas para retornar seu contato.</span></div>
        </div>
        <div className="lead-card">
          {leadStatus === 'success' ? <div className="lead-success" role="status"><div className="lead-success-icon"><Check size={28}/></div><span className="eyebrow">SOLICITAÇÃO ENVIADA</span><h3>Recebemos seus dados.</h3><p>A equipe VELLAR poderá entrar em contato pelos canais informados.</p><button type="button" className="outlined-button" onClick={() => { setLead({ vehicleType: '', brand: '', model: '', year: '', city: '', state: '', name: '', whatsapp: '', email: '', consent: false }); setLeadStep(0); setLeadStatus('idle'); }}>Enviar outra solicitação <ArrowRight size={16}/></button></div> : <form onSubmit={handleLeadSubmit} className="lead-form">
            <div className="lead-progress-head"><span>ANÁLISE INICIAL</span><strong>Etapa {leadStep + 1} de 5</strong></div>
            <div className="lead-progress"><span style={{ width: `${(leadStep + 1) * 20}%` }}/></div>
            {leadStep === 0 && <div className="lead-step" key="vehicle"><span className="lead-kicker">01 — SEU VEÍCULO</span><h3>Qual veículo você deseja proteger?</h3><p>Selecione a categoria que melhor descreve seu veículo.</p><div className="lead-options">{['Moto elétrica', 'Scooter elétrica', 'E-bike', 'Outro autopropelido'].map(option => <button type="button" key={option} className={lead.vehicleType === option ? 'lead-option selected' : 'lead-option'} onClick={() => { updateLead('vehicleType', option); setLeadError(''); }}><span>{option}</span>{lead.vehicleType === option && <Check size={17}/>}</button>)}</div></div>}
            {leadStep === 1 && <div className="lead-step" key="model"><span className="lead-kicker">02 — IDENTIFICAÇÃO</span><h3>Qual é a marca e o modelo?</h3><p>Essas informações ajudam a verificar a elegibilidade.</p><div className="lead-fields"><label>Marca<input required value={lead.brand} onChange={event => updateLead('brand', event.target.value)} placeholder="Ex.: Hitway"/></label><label>Modelo<input required value={lead.model} onChange={event => updateLead('model', event.target.value)} placeholder="Ex.: FX6"/></label><label>Ano<input required inputMode="numeric" value={lead.year} onChange={event => updateLead('year', event.target.value)} placeholder="Ex.: 2026" maxLength={4}/></label></div></div>}
            {leadStep === 2 && <div className="lead-step" key="location"><span className="lead-kicker">03 — LOCALIZAÇÃO</span><h3>Onde o veículo circula?</h3><p>Informe sua cidade para verificarmos a disponibilidade de atendimento.</p><div className="lead-fields lead-fields-location"><label>Cidade<input required value={lead.city} onChange={event => updateLead('city', event.target.value)} placeholder="Sua cidade"/></label><label>Estado (UF)<input required value={lead.state} onChange={event => updateLead('state', event.target.value.toUpperCase().slice(0,2))} placeholder="SP" maxLength={2}/></label></div></div>}
            {leadStep === 3 && <div className="lead-step" key="contact"><span className="lead-kicker">04 — SEUS DADOS</span><h3>Como podemos falar com você?</h3><p>Usaremos esses dados somente para responder sua solicitação.</p><div className="lead-fields"><label>Nome<input required autoComplete="name" value={lead.name} onChange={event => updateLead('name', event.target.value)} placeholder="Seu nome"/></label><label>WhatsApp<input required type="tel" autoComplete="tel" value={lead.whatsapp} onChange={event => updateLead('whatsapp', event.target.value)} placeholder="(11) 99999-9999"/></label><label>E-mail<input required type="email" autoComplete="email" value={lead.email} onChange={event => updateLead('email', event.target.value)} placeholder="voce@email.com"/></label></div></div>}
            {leadStep === 4 && <div className="lead-step" key="review"><span className="lead-kicker">05 — CONFIRMAÇÃO</span><h3>Confira seus dados.</h3><p>Verifique as informações antes de enviar.</p><div className="lead-review"><div><span>Veículo</span><strong>{lead.vehicleType} · {lead.brand} {lead.model} ({lead.year})</strong></div><div><span>Localização</span><strong>{lead.city} / {lead.state}</strong></div><div><span>Contato</span><strong>{lead.name} · {lead.whatsapp}</strong><strong>{lead.email}</strong></div></div><label className="lead-consent"><input type="checkbox" checked={lead.consent} onChange={event => updateLead('consent', event.target.checked)}/><span>Autorizo a VELLAR a utilizar os dados informados para analisar minha solicitação e entrar em contato. Li e concordo com o uso dos dados para essa finalidade, conforme a legislação de proteção de dados.</span></label></div>}
            {leadError && <p className="lead-error" role="alert">{leadError}</p>}
            {leadStatus === 'error' && <p className="lead-error">O envio não foi concluído. Você pode tentar novamente.</p>}
            <div className="lead-actions">{leadStep > 0 && <button type="button" className="lead-back" onClick={() => { setLeadStep(step => step - 1); setLeadError(''); }}>Voltar</button>}{leadStep < 4 ? <button type="button" className="button lead-next" onClick={nextLeadStep}>Continuar <ArrowRight size={16}/></button> : <button type="submit" className="button lead-next" disabled={leadStatus === 'sending' || !lead.consent}>{leadStatus === 'sending' ? 'Enviando...' : 'Enviar solicitação'} <ArrowUpRight size={16}/></button>}</div>
            <p className="lead-privacy">Não solicitamos CPF, placa ou documentos nesta etapa.</p>
          </form>}
        </div>
      </div>
    </section>
    <section id="vacina" className="feature-section"><div className="container split-layout"><div className="feature-copy"><span className="eyebrow"><Fingerprint size={15}/> {vellar.vaccineName.toUpperCase()}</span><h2>Seu veículo tem valor.<br/>Agora, tem <span>identidade.</span></h2><p>Uma camada inteligente de segurança que conecta identificação, prevenção e controle ao seu veículo.</p><ul className="feature-list"><li><CircleCheck/>Identificadores únicos e integrados ao patrimônio</li><li><CircleCheck/>Selos de integridade para veículo e componentes</li><li><CircleCheck/>QR Code conectado à identificação veicular</li></ul><a href="#como-funciona" className="outlined-button">Conheça a Vacina Antifurto <ArrowUpRight size={16}/></a><span className="feature-note"><Shield size={13}/>Não é só identificação. É prevenção inteligente.</span></div><VaccineVisual/></div></section>
    <section id="consulta" className="section container split-layout consultation-section"><PhoneVisual/><div className="feature-copy"><span className="eyebrow"><ScanLine size={15}/> {vellar.consultationName.toUpperCase()}</span><h2>A informação certa.<br/>Na palma <span>da mão.</span></h2><p>Um QR Code. Uma consulta. Mais transparência sobre a identidade e a situação cadastral do veículo.</p><div className="consultation-features"><div><QrCode/><span><strong>Consulta pública</strong>A identificação pode ser consultada por qualquer pessoa.</span></div><div><ShieldCheck/><span><strong>Histórico que importa</strong>Visibilidade para registros de furto e roubo.</span></div><div><Fingerprint/><span><strong>Identidade verificável</strong>Uma conexão entre o veículo e seu cadastro.</span></div></div><button className="outlined-button" onClick={() => setModal('consultation')}>Conheça a experiência de consulta <ArrowUpRight size={16}/></button></div></section>
    <section id="protecao" className="section coverage-section"><div className="container"><div className="section-heading"><span className="eyebrow"><span className="tiny-line"/> {vellar.protectionName.toUpperCase()}</span><div className="heading-row"><h2>Mais proteção.<br/>Menos preocupações.</h2><p>Do seu patrimônio aos imprevistos do dia a dia,<br className="desktop-break"/> cuidado com o que faz você seguir em frente.</p></div></div><div className="coverage-grid">{coverage.map(({icon: Icon, title, text}) => <article className="coverage-card" key={title}><Icon size={28}/><h3>{title}</h3><p>{text}</p></article>)}</div><div className="coverage-bottom"><span><CheckCheck size={15}/>Proteção para o veículo. Cuidado com seus componentes.</span><button onClick={() => setModal('conditions')}>Consultar condições e regras <ArrowUpRight size={14}/></button></div></div></section>
    <section id="como-funciona" className="section container steps-section"><div className="section-heading centered"><span className="eyebrow"><span className="tiny-line"/> SIMPLES DO INÍCIO AO DESTINO</span><h2>Seu próximo passo é mais seguro.</h2><p>Uma jornada simples para fazer parte do ecossistema VELLAR.</p></div><div className="steps">{steps.map(([title, text], i) => <div className="step" key={title}><div className="step-circle">{i === 4 ? <Check size={24}/> : String(i + 1).padStart(2, '0')}</div><h3>{title}</h3><p>{text}</p></div>)}</div></section>
    <section className="difference-section"><div className="container difference-inner"><div><span className="eyebrow">INTELIGENTE POR NATUREZA</span><h2>Não é só sobre proteger.<br/>É sobre seguir livre.</h2></div><div className="difference-items">{[{icon: ShieldCheck, text: 'Proteção patrimonial'}, {icon: Fingerprint, text: 'Identificação inteligente'}, {icon: ScanLine, text: 'Consulta pública'}, {icon: Battery, text: 'Cuidado com os componentes'}, {icon: Truck, text: 'Assistência no caminho'}].map(({icon: Icon, text}) => <span key={text}><Icon size={18}/>{text}</span>)}</div></div></section>
    <section id="duvidas" className="section container faq-section"><div className="section-heading"><span className="eyebrow"><span className="tiny-line"/> SEM COMPLICAÇÃO</span><h2>Boas perguntas.<br/>Respostas claras.</h2><p>O que você precisa saber<br/>para dar o próximo passo.</p><button className="text-link" onClick={contact}>Fale com a VELLAR <ArrowUpRight size={16}/></button></div><Accordion type="single" collapsible className="faq-list">{faqs.map((faq, i) => <AccordionItem key={faq.question} value={String(i)}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent>{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></section>
    <section className="final-section container"><div className="final-glow"/><span className="eyebrow"><Sparkles size={15}/> SEU FUTURO MERECE PROTEÇÃO</span><h2>Vá mais longe.<br/><span>A gente cuida do caminho.</span></h2><p>Mobilidade é liberdade. Proteção é poder aproveitar cada destino.</p><button className="button" onClick={contact}>Quero fazer parte da VELLAR <ArrowUpRight size={18}/></button><div className="final-small"><ShieldCheck size={14}/>Seu veículo. Sua liberdade. Nossa proteção.</div></section>
    <footer className="container footer"><div className="footer-top"><div><a href="#inicio" aria-label="VELLAR — voltar ao início"><Brand/></a><p>Proteção inteligente.<br/>Mobilidade sem limites.</p></div><div><span className="footer-label">ECOSSISTEMA</span><a href="#protecao">{vellar.protectionName}</a><a href="#vacina">{vellar.vaccineName}</a><a href="#consulta">{vellar.consultationName}</a></div><div><span className="footer-label">EXPLORE</span><a href="#como-funciona">Como funciona</a><a href="#duvidas">Perguntas frequentes</a><button onClick={() => setModal('conditions')}>Condições e regras</button></div><div><span className="footer-label">VAMOS CONVERSAR</span><button className="footer-contact" onClick={contact}>WhatsApp comercial <ArrowUpRight size={16}/></button><span className="footer-note">Seu próximo destino começa aqui.</span></div></div><div className="footer-bottom"><span>© 2026 VELLAR. Todos os direitos reservados.</span><span>FEITA PARA QUEM MOVE O FUTURO <Zap size={12}/></span></div></footer>
    <Dialog open={modal !== null} onOpenChange={open => { if (!open) setModal(null); }}><DialogContent className="vellar-dialog"><DialogHeader><div className="dialog-icon">{modal === 'consultation' ? <ScanLine/> : <ShieldCheck/>}</div><DialogTitle>{modal === 'contact' ? 'Seu próximo passo começa aqui.' : modal === 'consultation' ? 'Uma consulta. Mais confiança.' : 'Condições e regras de proteção'}</DialogTitle><DialogDescription>{modal === 'contact' ? 'O atendimento será feito pelo WhatsApp comercial da VELLAR. O canal oficial está em configuração e será disponibilizado aqui.' : modal === 'consultation' ? 'Conheça a proposta da VELLAR Consulta. Esta apresentação é demonstrativa e não consulta veículos reais.' : 'As coberturas estão sujeitas às condições de adesão e à elegibilidade do veículo. Os documentos oficiais devem ser fornecidos pela VELLAR antes da contratação.'}</DialogDescription></DialogHeader>{modal === 'consultation' ? <><div className="demo-info"><span><Fingerprint size={18}/>Identificação do veículo</span><span><ShieldCheck size={18}/>Situação cadastral e ocorrências</span><span><QrCode size={18}/>Acesso pela leitura do QR Code</span></div><p className="dialog-note">Nenhum dado pessoal ou registro real é exibido neste site.</p></> : modal === 'conditions' ? <div className="demo-info"><p><strong>Guincho 24 horas</strong><br/>Até duas utilizações anuais, conforme os limites e a abrangência contratados.</p><p><strong>Ativação</strong><br/>Após as etapas de adesão, instalação e validação da vistoria digital.</p><p><strong>Documentação oficial</strong><br/>Consulte regras, exclusões, limites e componentes elegíveis com a equipe VELLAR.</p></div> : <a href="#duvidas" className="outlined-button" onClick={() => setModal(null)}>Tirar dúvidas sobre a proteção <ChevronRight size={16}/></a>}</DialogContent></Dialog>
  </main>;
}
