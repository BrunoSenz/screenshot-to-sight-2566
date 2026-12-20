import { ArrowUpRight, BatteryCharging, Check, Fingerprint, LockKeyhole, ScanLine, ShieldCheck } from 'lucide-react';

export function Brand({ compact = false }: { compact?: boolean }) {
  return <span className={`brand ${compact ? 'brand-small' : ''}`}><svg viewBox="0 0 34 36" fill="none" aria-hidden="true"><path d="M2 4h8l7 18 7-18h8L19 33h-4L2 4Z" fill="currentColor"/><path d="m14 4 3 8 3-8h-6Z" fill="currentColor"/></svg>VELLAR<span className="brand-dot">®</span></span>;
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
  return <div className="vaccine-visual" aria-label="Conceito visual do kit de identificação VELLAR"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="kit-card"><div className="kit-top"><Brand compact/><ShieldCheck size={23}/></div><span className="kit-overline">IDENTIFICAÇÃO INTELIGENTE</span><h3>Um novo nível<br/>de proteção.</h3><div className="kit-bottom"><QRVisual/><div><strong>VACINA ANTIFURTO</strong><span>Identidade única. Segurança integrada.</span><small>VLR · 000 248 617</small></div></div><div className="kit-edge"/></div><div className="identifier-tag"><Fingerprint size={26}/><div><strong>Identidade protegida</strong><span>Integrada ao seu veículo</span></div><Check size={16}/></div><span className="visual-caption">Representação ilustrativa do kit</span></div>;
}

export function PhoneVisual() {
  return <div className="phone-scene"><div className="phone"><div className="phone-camera"/><div className="phone-status"><span>9:41</span><span>▮▮▮ ▰</span></div><div className="phone-brand"><Brand compact/><span>CONSULTA</span></div><div className="phone-content"><div className="phone-scan"><ScanLine size={24}/></div><h3>Conheça a história.<br/>Confira a identidade.</h3><p>Identificação veicular VELLAR</p><div className="phone-vehicle"><BatteryCharging size={40}/><span>MOTO ELÉTRICA<strong>Veículo demonstrativo</strong></span><ArrowUpRight size={17}/></div><div className="phone-verified"><ShieldCheck size={20}/><div><strong>Sem registro de ocorrência</strong><span>Situação ilustrativa</span></div></div><dl><div><dt>Identificação</dt><dd>VLR 000 248 617</dd></div><div><dt>Categoria</dt><dd>Mobilidade elétrica</dd></div><div><dt>Registro</dt><dd>Identificado</dd></div></dl><div className="phone-security"><LockKeyhole size={13}/>Consulta pública. Dados protegidos.</div></div><div className="phone-home"/></div><div className="phone-floating"><ScanLine size={24}/><span>Escaneou.<strong>Consultou.</strong></span><Check size={18}/></div><span className="visual-caption">Interface ilustrativa · dados de demonstração</span></div>;
}
