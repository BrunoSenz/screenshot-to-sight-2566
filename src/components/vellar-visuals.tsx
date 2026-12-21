import { ArrowUpRight, BatteryCharging, Check, Fingerprint, LockKeyhole, ScanLine, ShieldCheck } from 'lucide-react';

export function Brand({ compact = false }: { compact?: boolean }) {
  return <span className={`brand ${compact ? 'brand-small' : ''}`}><img className="brand-mark" src="https://www.vellarconsultoria.com.br/logo.png" alt="" aria-hidden="true" />Vellar<span className="brand-dot">®</span></span>;
}


const manufacturerMarks: Record<string, string> = {
  GOO: 'M12 5a7 7 0 1 0 0 14a7 7 0 0 0 0-14Zm0 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8ZM21 7v10',
  HITWAY: 'M3 5v14M9 5v14M3 12h6M13 5l4 14l4-14',
  SHINERAY: 'M5 5l14 14M19 5L5 19M12 3v18',
  VOLTZ: 'M13 2L5 13h6l-1 9l9-12h-6l1-8Z',
  WATTS: 'M2 6l4 13l5-9l5 9l6-13',
  TAILG: 'M4 5h16M12 5v14M6 19h12',
  NIU: 'M4 18V6l8 12V6l8 12V6',
  YADEA: 'M12 2l9 5v10l-9 5l-9-5V7l9-5Zm-4 7l4 7l4-7',
  CALOI: 'M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0Zm4 0h8',
  SENSE: 'M19 6H9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8H5',
  XIAOMI: 'M4 18V6h7a4 4 0 0 1 4 4v8M15 10h5v8',
  'MOTO CHEFE': 'M3 17l3-8h12l3 8M8 9l4-5l4 5M9 17h6',
};
export function ManufacturerLogo({ name }: { name: string }) {
  const wordClass = name === 'NIU' ? 'is-niu' : name === 'SHINERAY' ? 'is-shineray' : name === 'CALOI' ? 'is-caloi' : name === 'MOTO CHEFE' ? 'is-moto-chefe' : '';
  return <span className={`manufacturer-logo ${wordClass}`} role="img" aria-label={`Logo ${name}`}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={manufacturerMarks[name] || 'M4 5h16v14H4z'} /></svg>
    <span>{name === 'MOTO CHEFE' ? <>MOTO <b>CHEFE</b></> : name}</span>
  </span>;
}

export function QRVisual() {
  return <svg className="qr" viewBox="0 0 29 29" aria-label="Representação ilustrativa de QR Code" role="img"><rect width="29" height="29" fill="var(--paper)"/>{Array.from({length: 25}, (_, y) => Array.from({length: 25}, (_, x) => {
    const finder = (x < 7 && y < 7) || (x > 17 && y < 7) || (x < 7 && y > 17);
    const fx = x > 17 ? x - 18 : x; const fy = y > 17 ? y - 18 : y;
    const filled = finder ? fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4) : (x * 13 + y * 7 + x * y) % 5 < 2;
    return filled ? <rect key={`${x}-${y}`} x={x + 2} y={y + 2} width="1" height="1" fill="var(--ink)"/> : null;
  }))}</svg>;
}

export function VaccineVisual() {
  return <div className="vaccine-visual vaccine-photo-scene" aria-label="Foto real da identificação antifurto aplicada em uma moto elétrica">
    <div className="vaccine-photo-card">
      <img src="/images/traseira-moto-vacina.jpeg" alt="Adesivo de identificação antifurto aplicado na traseira de uma moto elétrica" loading="lazy"/>
      <div className="vaccine-photo-shade"/>
      <div className="vaccine-photo-top"><span><Fingerprint size={15}/> VACINA ANTIFURTO</span><ShieldCheck size={21}/></div>
      <div className="vaccine-photo-caption"><strong>Identificação aplicada ao veículo.</strong><span>Um detalhe visível, integrado à proteção Vellar.</span></div>
    </div>
    <div className="vaccine-application-grid" aria-label="Exemplos de aplicação dos selos VOID">
      <figure className="vaccine-application">
        <img src="/images/Void-chassi.jpeg" alt="Selo VOID aplicado em uma área do chassi preto da motocicleta" loading="lazy"/>
        <figcaption>Aplicação no chassi</figcaption>
      </figure>
      <figure className="vaccine-application">
        <img src="/images/Void-bateria.jpeg" alt="Selo VOID aplicado na carcaça preta da bateria" loading="lazy"/>
        <figcaption>Aplicação na bateria</figcaption>
      </figure>
    </div>
  </div>;
}

export function PhoneVisual() {
  return <div className="phone-scene"><div className="phone"><div className="phone-camera"/><div className="phone-status"><span>9:41</span><span>▮▮▮ ▰</span></div><div className="phone-brand"><Brand compact/><span>Vellar ID</span></div><div className="phone-content"><div className="phone-scan"><ScanLine size={24}/></div><h3>Conheça a história.<br/>Confira a identidade.</h3><p>Identificação veicular Vellar ID</p><div className="phone-vehicle"><BatteryCharging size={40}/><span>MOTO ELÉTRICA<strong>Veículo demonstrativo</strong></span><ArrowUpRight size={17}/></div><div className="phone-verified"><ShieldCheck size={20}/><div><strong>Sem registro de ocorrência</strong><span>Situação ilustrativa</span></div></div><dl><div><dt>Identificação</dt><dd>VLR 000 248 617</dd></div><div><dt>Categoria</dt><dd>Mobilidade elétrica</dd></div><div><dt>Registro</dt><dd>Identificado</dd></div></dl><div className="phone-security"><LockKeyhole size={13}/>Consulta pública. Dados protegidos.</div></div><div className="phone-home"/></div><div className="phone-floating"><ScanLine size={24}/><span>Escaneou.<strong>Consultou.</strong></span><Check size={18}/></div><span className="visual-caption">Interface ilustrativa · dados de demonstração</span></div>;
}
