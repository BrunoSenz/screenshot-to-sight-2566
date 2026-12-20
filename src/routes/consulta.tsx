import { createFileRoute } from '@tanstack/react-router';
import { ConsultationPage } from '@/components/portal-pages';

export const Route = createFileRoute('/consulta')({
  head: () => ({ meta: [
    { title: 'Consulta de identificação | VELLAR' },
    { name: 'description', content: 'Consulte a identificação VELLAR do veículo pelo código presente nos selos de segurança VOID.' },
  ] }),
  component: () => <ConsultationPage/>,
});
