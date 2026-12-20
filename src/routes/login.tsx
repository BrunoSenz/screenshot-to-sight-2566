import { createFileRoute } from '@tanstack/react-router';
import { LoginPage } from '@/components/portal-pages';

export const Route = createFileRoute('/login')({
  head: () => ({ meta: [
    { title: 'Área do associado | Vellar' },
    { name: 'description', content: 'Acesse sua área exclusiva de associado Vellar.' },
  ] }),
  component: LoginPage,
});
