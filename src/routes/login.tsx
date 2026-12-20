import { createFileRoute } from '@tanstack/react-router';
import { LoginPage } from '@/components/portal-pages';

export const Route = createFileRoute('/login')({
  head: () => ({ meta: [
    { title: 'Área do associado | VELLAR' },
    { name: 'description', content: 'Acesse sua área exclusiva de associado VELLAR.' },
  ] }),
  component: LoginPage,
});
