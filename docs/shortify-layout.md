# Shortify Layout Component

Componente de layout reutilizável para a aplicação Shortify.

## Localização

`resources/js/layouts/shortify-layout.tsx`

## Props

```typescript
interface ShortifyLayoutProps {
    children: ReactNode;          // Conteúdo da página
    title?: string;                // Título da página (opcional, padrão: "Shortify - Modern Link Shortener")
    auth?: SharedData['auth'];     // Dados de autenticação do usuário
}
```

## Características

- **Header**: Logo Shortify + Links de navegação (Login/Sign Up ou Dashboard)
- **Main**: Área de conteúdo centralizada e responsiva
- **Footer**: Links (Terms, Privacy, About) + Copyright
- **Estilos**: Fundo escuro com gradiente, fonte Inter, Material Icons
- **Animações**: CSS customizadas (growLink, bounceSeed, fadeIn)

## Como Usar

### Exemplo Básico

```tsx
import ShortifyLayout from '@/layouts/shortify-layout';
import { type SharedData } from '@/types';

export default function MinhaPage({ auth }: { auth: SharedData['auth'] }) {
    return (
        <ShortifyLayout auth={auth}>
            <div className="flex w-full flex-col items-center gap-8">
                <h1 className="text-4xl font-bold text-white">
                    Minha Página
                </h1>
                <p className="text-neutral-400">
                    Conteúdo da página aqui...
                </p>
            </div>
        </ShortifyLayout>
    );
}
```

### Exemplo com Título Personalizado

```tsx
import ShortifyLayout from '@/layouts/shortify-layout';

export default function MinhaPage({ auth }) {
    return (
        <ShortifyLayout auth={auth} title="Minha Página - Shortify">
            {/* Seu conteúdo aqui */}
        </ShortifyLayout>
    );
}
```

## Páginas que Usam o Layout

1. **Shorten/Index.tsx** - Página principal de encurtamento de URLs
2. **welcome.tsx** - Página inicial/welcome do projeto

## Estrutura do Layout

```
┌─────────────────────────────────────────┐
│  Header (Logo + Nav)                    │
├─────────────────────────────────────────┤
│                                         │
│                                         │
│         Main Content                    │
│         (Centralizado)                  │
│                                         │
│                                         │
├─────────────────────────────────────────┤
│  Footer (Links + Copyright)             │
└─────────────────────────────────────────┘
```

## Animações Disponíveis

O layout inclui as seguintes animações CSS:

- `growLink`: Crescimento horizontal com fade
- `bounceSeed`: Bouncing com rotação
- `fadeIn`: Fade in simples

Essas animações podem ser usadas em qualquer conteúdo dentro do layout usando inline styles.

## Notas

- O layout detecta automaticamente se o usuário está autenticado e ajusta o header
- As fontes e ícones são carregados via CDN do Google Fonts
- O design é totalmente responsivo (mobile-first)
- Dark mode por padrão com fundo gradiente
