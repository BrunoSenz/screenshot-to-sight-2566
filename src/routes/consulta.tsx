import { createFileRoute } from '@tanstack/react-router';
import { ConsultationPage } from '@/components/portal-pages';

export const Route = createFileRoute('/consulta')({
  head: () => ({ meta: [
    { title: 'Vellar ID | Identificação veicular' },
    { name: 'description', content: 'Consulte a identificação do veículo pelo código presente nos selos de segurança VOID usando o Vellar ID.' },
  ] }),
  component: () => <ConsultationPage/>,
});
