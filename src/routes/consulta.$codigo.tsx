import { createFileRoute } from '@tanstack/react-router';
import { ConsultationPage } from '@/components/portal-pages';

export const Route = createFileRoute('/consulta/$codigo')({
  head: () => ({ meta: [
    { title: 'Vellar ID | Identificação veicular' },
    { name: 'description', content: 'Consulte a identificação do veículo pelo código presente nos selos de segurança VOID usando o Vellar ID.' },
  ] }),
  component: ConsultationByCode,
});

function ConsultationByCode() {
  const { codigo } = Route.useParams();
  return <ConsultationPage initialCode={codigo}/>;
}
