import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página não carregou
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo deu errado. Tente atualizar ou volte ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/10"
          >
            Início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Psicóloga Cristina D. Morellato — Atendimento Clínico em São Caetano do Sul" },
      {
        name: "description",
        content:
          "Atendimento psicológico ético e humanizado em São Caetano do Sul. Psicologia Clínica e Analítica Junguiana para jovens, adultos e idosos. Agende pelo WhatsApp.",
      },
      { name: "author", content: "Cristina D. Morellato" },
      { property: "og:title", content: "Psicóloga Cristina D. Morellato — Atendimento Clínico em São Caetano do Sul" },
      {
        property: "og:description",
        content:
          "Atendimento psicológico ético e humanizado em São Caetano do Sul. Psicologia Clínica e Analítica Junguiana para jovens, adultos e idosos. Agende pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Psicóloga Cristina D. Morellato — Atendimento Clínico em São Caetano do Sul" },
      { name: "twitter:description", content: "Atendimento psicológico ético e humanizado em São Caetano do Sul. Psicologia Clínica e Analítica Junguiana para jovens, adultos e idosos. Agende pelo WhatsApp." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b960d3c4-d609-4981-b23e-02781ec60eda/id-preview-67d22e65--4c64abdd-112a-4ae6-80c3-f42c4d539e20.lovable.app-1784214087422.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b960d3c4-d609-4981-b23e-02781ec60eda/id-preview-67d22e65--4c64abdd-112a-4ae6-80c3-f42c4d539e20.lovable.app-1784214087422.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Psychologist",
          name: "Cristina D. Morellato",
          description:
            "Psicóloga Clínica e Analítica Junguiana. Atendimento humanizado em São Caetano do Sul.",
          telephone: "+55-11-99533-8626",
          address: {
            "@type": "PostalAddress",
            streetAddress: "R. Niterói, 385",
            addressLocality: "São Caetano do Sul",
            addressRegion: "SP",
            postalCode: "09510-200",
            addressCountry: "BR",
          },
          openingHours: [
            "Mo 10:30-20:30",
            "Tu 08:00-20:30",
            "We 10:30-21:00",
            "Th 08:00-21:00",
            "Fr 09:00-18:00",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
