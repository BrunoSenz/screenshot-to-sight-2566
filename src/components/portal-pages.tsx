import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BatteryCharging, CheckCircle2, Fingerprint, HelpCircle, LockKeyhole, QrCode, ScanLine, ShieldCheck } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Brand } from '@/components/vellar-visuals';

function PortalShell({ children, eyebrow, title, description }: { children: ReactNode; eyebrow: string; title: React.ReactNode; description: string }) {
  return <main className="portal-page">
    <div className="portal-noise" aria-hidden="true"/>
    <header className="portal-header"><Link to="/" aria-label="Voltar ao início"><Brand/></Link><Link to="/" className="portal-back"><ArrowLeft size={15}/> Voltar ao site</Link></header>
    <div className="portal-main">
      <section className="portal-intro"><span className="eyebrow"><span className="tiny-line"/>{eyebrow}</span><h1>{title}</h1><p>{description}</p></section>
      {children}
    </div>
    <footer className="portal-footer"><span>© 2026 VELLAR. Todos os direitos reservados.</span><span><ShieldCheck size={13}/> Identificação e proteção para mobilidade elétrica</span></footer>
  </main>;
}

export function ConsultationPage({ initialCode = '' }: { initialCode?: string }) {
  const [code, setCode] = useState(initialCode.toUpperCase());
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (code.trim()) setSubmitted(true);
  };
  return <PortalShell eyebrow="VELLAR CONSULTA" title={<>A identidade do seu veículo.<br/><span>Em uma consulta.</span></>} description="Confira a identificação vinculada ao veículo por meio do código exclusivo presente nos selos de segurança VELLAR.">
    <div className="portal-grid consultation-portal-grid">
      <section className="portal-panel consultation-search-panel">
        <div className="portal-panel-icon"><ScanLine size={22}/></div>
        <span className="portal-kicker">CONSULTA DE IDENTIFICAÇÃO</span>
        <h2>Informe o código VELLAR</h2>
        <p>Digite a numeração encontrada em um dos selos VOID instalados no veículo.</p>
        <form className="portal-form" onSubmit={handleSubmit}>
          <label htmlFor="vellar-code">Código de identificação</label>
          <div className="portal-code-input"><Fingerprint size={18}/><input id="vellar-code" value={code} onChange={event => { setCode(event.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24)); setSubmitted(false); }} placeholder="Ex.: VLR-000248617" autoComplete="off" required/><button type="button" aria-label="Limpar código" onClick={() => { setCode(''); setSubmitted(false); }}>×</button></div>
          <button className="portal-submit" type="submit">Consultar identificação <ArrowRight size={17}/></button>
        </form>
        {submitted && <div className="portal-notice" role="status"><HelpCircle size={17}/><span><strong>Consulta ainda não disponível</strong>O formulário está pronto, mas a consulta de registros reais será ativada quando o cadastro digital VELLAR estiver integrado. Nenhuma informação foi consultada.</span></div>}
        <div className="portal-privacy"><LockKeyhole size={13}/> A consulta não exibe dados pessoais do proprietário.</div>
      </section>
      <aside className="portal-panel portal-guide">
        <span className="portal-kicker">ONDE ENCONTRAR</span>
        <h2>O código está nos selos VOID.</h2>
        <p>Você encontra a mesma numeração em dois pontos do veículo:</p>
        <div className="void-location"><div className="void-location-icon"><Fingerprint size={22}/></div><div><strong>Selo do chassi</strong><span>Aplicado em uma área do quadro/chassi do veículo.</span></div><span className="void-index">01</span></div>
        <div className="void-location"><div className="void-location-icon"><BatteryCharging size={22}/></div><div><strong>Selo da bateria</strong><span>Aplicado na bateria ou em seu compartimento, conforme o modelo.</span></div><span className="void-index">02</span></div>
        <div className="void-equal"><CheckCircle2 size={16}/><span>Os dois selos devem apresentar o mesmo código de identificação.</span></div>
        <div className="portal-guide-foot"><QrCode size={17}/><span>Se chegou até aqui pelo QR Code, o código pode ser preenchido automaticamente no endereço da consulta.</span></div>
      </aside>
    </div>
    <p className="portal-disclaimer">A identificação VELLAR é uma camada adicional de rastreabilidade. A consulta não substitui a conferência física dos selos, dos documentos e das marcações originais do veículo.</p>
  </PortalShell>;
}

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(true);
  };
  return <PortalShell eyebrow="ÁREA DO ASSOCIADO" title={<>Sua proteção.<br/><span>Sempre por perto.</span></>} description="Acesse sua área exclusiva para acompanhar as informações relacionadas à sua proteção VELLAR.">
    <section className="portal-panel login-panel">
      <div className="portal-panel-icon"><LockKeyhole size={22}/></div>
      <span className="portal-kicker">ACESSO SEGURO</span>
      <h2>Entre na sua conta</h2>
      <p>Use os dados de acesso cadastrados com a VELLAR.</p>
      <form className="portal-form" onSubmit={handleSubmit}>
        <label htmlFor="member-email">E-mail</label>
        <input id="member-email" className="portal-text-input" type="email" autoComplete="username" placeholder="voce@email.com" value={email} onChange={event => { setEmail(event.target.value); setNotice(false); }} required/>
        <label htmlFor="member-password">Senha</label>
        <input id="member-password" className="portal-text-input" type="password" autoComplete="current-password" placeholder="Digite sua senha" value={password} onChange={event => { setPassword(event.target.value); setNotice(false); }} required/>
        <button className="portal-submit" type="submit">Entrar na área do associado <ArrowRight size={17}/></button>
      </form>
      {notice && <div className="portal-notice" role="status"><HelpCircle size={17}/><span><strong>Acesso em implantação</strong>A interface está pronta, mas a autenticação será ativada junto com o sistema de associados. Nenhum dado foi enviado ou validado.</span></div>}
      <div className="portal-login-help"><LockKeyhole size={14}/><span>Se ainda não possui acesso, aguarde as orientações da equipe VELLAR.</span></div>
    </section>
  </PortalShell>;
}
