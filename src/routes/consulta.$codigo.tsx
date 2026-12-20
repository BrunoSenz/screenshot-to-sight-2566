import { createFileRoute } from '@tanstack/react-router';
import { ConsultationPage } from '@/components/portal-pages';

export const Route = createFileRoute('/consulta/$codigo')({
  head: () => ({ meta: [
    { title: 'Consulta de identificação | VELLAR' },
    { name: 'description', content: 'Consulte a identificação VELLAR do veículo pelo código presente nos selos de segurança VOID.' },
  ] }),
  component: ConsultationByCode,
});

function ConsultationByCode() {
  const { codigo } = Route.useParams();
  return <ConsultationPage initialCode={codigo}/>;
}
