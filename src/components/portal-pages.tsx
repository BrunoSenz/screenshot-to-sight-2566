import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BatteryCharging, CheckCircle2, Fingerprint, HelpCircle, LockKeyhole, LogIn, Menu, QrCode, ScanLine, ShieldCheck, X } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Brand } from '@/components/vellar-visuals';

function PortalShell({ children, eyebrow, title, description, pageClassName = '' }: { children: ReactNode; eyebrow: string; title: ReactNode; description: string; pageClassName?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main className={`portal-page ${pageClassName}`}>
    <div className="portal-noise" aria-hidden="true"/>
    <header className="floating-nav portal-floating-nav"><Link to="/" aria-label="Vellar — início"><Brand/></Link><nav aria-label="Navegação principal" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>{[['/#protecao', 'Protect+'], ['/#vacina', 'Vacina Antifurto'], ['/#consulta', 'Vellar ID'], ['/#como-funciona', 'Como funciona']].map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label === 'Protect+' ? <>Protect<span className="protect-plus">+</span></> : label}</a>)}<a href="/login" className="nav-member-link" onClick={() => setMenuOpen(false)}><LogIn size={15}/> Área do associado</a></nav><a href="/" className="button nav-cta">Conheça a Vellar <ArrowUpRight size={15}/></a><button className="menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></header>
    <div className="portal-main">
      <section className="portal-intro"><span className="eyebrow"><span className="tiny-line"/>{eyebrow}</span><h1>{title}</h1><p>{description}</p></section>
      {children}
    </div>
    <footer className="portal-footer"><span>© 2026 Vellar. Todos os direitos reservados.</span><span><ShieldCheck size={13}/> Identificação e proteção para mobilidade elétrica</span></footer>
  </main>;
}

export function ConsultationPage({ initialCode = '' }: { initialCode?: string }) {
  const [code, setCode] = useState(initialCode.toUpperCase());
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (code.trim()) setSubmitted(true);
  };
  return <PortalShell eyebrow="Vellar ID" title={<>Consulta de<br/><span>identificação.</span></>} description="Verifique o registro de identificação de um veículo utilizando o código impresso nos selos de segurança Vellar." pageClassName="consultation-page">
    <div className="portal-grid consultation-portal-grid">
      <section className="portal-panel consultation-search-panel">
        <div className="portal-panel-icon"><ScanLine size={22}/></div>
        <span className="portal-kicker">CONSULTA DE IDENTIFICAÇÃO</span>
        <h2>Consultar código</h2>
        <p>Informe a numeração localizada em um dos selos VOID aplicados ao veículo.</p>
        <form className="portal-form" onSubmit={handleSubmit}>
          <label htmlFor="vellar-code">Código de identificação</label>
          <div className="portal-code-input"><Fingerprint size={18}/><input id="vellar-code" value={code} onChange={event => { setCode(event.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24)); setSubmitted(false); }} placeholder="Digite o código de identificação" autoComplete="off" required/><button type="button" aria-label="Limpar código" onClick={() => { setCode(''); setSubmitted(false); }}>×</button></div>
          <button className="portal-submit" type="submit">Consultar identificação <ArrowRight size={17}/></button>
        </form>
        {submitted && <div className="portal-notice" role="status"><HelpCircle size={17}/><span><strong>Consulta ainda não disponível</strong>O formulário está pronto, mas a consulta de registros reais será ativada quando o cadastro digital Vellar ID estiver integrado. Nenhuma informação foi consultada.</span></div>}
        <div className="portal-privacy"><LockKeyhole size={13}/> A consulta pública não apresenta dados pessoais do proprietário.</div>
      </section>
      <aside className="portal-panel portal-guide">
        <span className="portal-kicker">LOCALIZAÇÃO DO CÓDIGO</span>
        <h2>Consulte a numeração nos selos VOID.</h2>
        <p>O mesmo código é aplicado em dois pontos de identificação:</p>
        <div className="void-location"><div className="void-location-icon"><Fingerprint size={22}/></div><div><strong>Selo do chassi</strong><span>Selo VOID aplicado ao chassi do veículo.</span></div><span className="void-index">01</span></div>
        <div className="void-location"><div className="void-location-icon"><BatteryCharging size={22}/></div><div><strong>Selo da bateria</strong><span>Selo VOID aplicado à bateria ou ao seu compartimento.</span></div><span className="void-index">02</span></div>
        <div className="void-equal"><CheckCircle2 size={16}/><span>A numeração dos selos do chassi e da bateria deve ser idêntica.</span></div>
        <div className="portal-guide-foot"><QrCode size={17}/><span>O QR Code do selo pode direcionar diretamente para esta página com o código de identificação preenchido.</span></div>
      </aside>
    </div>
    <p className="portal-disclaimer">Esta consulta apresenta informações do registro Vellar ID. A verificação deve ser complementada pela inspeção dos selos, dos documentos e das marcações originais do veículo.</p>
  </PortalShell>;
}

export function LoginPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(true);
  };
  return <main className="login-page">
    <header className="floating-nav">
      <Link to="/" aria-label="Vellar — início"><Brand/></Link>
      <nav aria-label="Navegação principal" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
        {['/#protecao', '/#vacina', '/#consulta', '/#como-funciona', '/#sobre'].map((href, index) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{['Protect+', 'Vacina Antifurto', 'Vellar ID', 'Como funciona', 'Sobre'][index] === 'Protect+' ? <>Protect<span className="protect-plus">+</span></> : ['Protect+', 'Vacina Antifurto', 'Vellar ID', 'Como funciona', 'Sobre'][index]}</a>)}
        <a href="/login" className="nav-member-link"><LogIn size={15}/> Área do associado</a>
      </nav>
      <a href="/" className="button nav-cta">Conheça a Vellar <ArrowUpRight size={15}/></a>
      <button className="menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <section className="login-content" aria-labelledby="login-title">
      <h1 id="login-title">Acesse sua conta</h1>
      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="member-email">E-mail</label>
        <input id="member-email" type="email" autoComplete="username" placeholder="voce@email.com" value={email} onChange={event => { setEmail(event.target.value); setNotice(false); }} required/>
        <label htmlFor="member-password">Senha</label>
        <input id="member-password" type="password" autoComplete="current-password" placeholder="Sua senha" value={password} onChange={event => { setPassword(event.target.value); setNotice(false); }} required/>
        <a className="login-forgot-link" href="/recuperar-senha">Esqueci minha senha</a>
        <button className="login-submit" type="submit">Entrar</button>
      </form>
      {notice && <p className="login-notice" role="status">A autenticação ainda está em implantação. Nenhum dado foi enviado.</p>}
    </section>
  </main>;
}
