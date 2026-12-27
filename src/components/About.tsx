import { ScrollReveal } from './ScrollReveal';

export function About() {
  return (
    <section
      id="sobre"
      className="bg-light-surface py-gutter-xl md:py-section border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        <ScrollReveal
          wrapperClassName="md:col-span-5 min-w-0"
          className="flex flex-col gap-gutter-md"
        >
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary uppercase">
            SOBRE MIM
          </h2>
          <div className="w-16 h-1 bg-light-secondary-container" />
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            21 anos · Criador de conteúdo desde 2024 · Moçambique
          </p>

          <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-light-primary">Resultados</h3>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              No YouTube, o meu canal <strong>Decifra Pet</strong> (criado em março de 2026) já soma <strong>+150 377 visualizações</strong>, 815 subscritores e 33 vídeos publicados. No Instagram, o perfil <strong>Ana Luisa Fernandes</strong> (<strong>@analusaf.oficial</strong>) atingiu <strong>+30 mil seguidores</strong> e <strong>+245 623 visualizações</strong>.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delayClass="delay-100"
          wrapperClassName="md:col-span-7 min-w-0"
          className="flex flex-col gap-gutter-md md:border-l md:border-light-outline-variant md:pl-gutter-xl"
        >
          <p className="font-body text-body-lg text-light-on-surface text-pretty">
            Sou o <strong>Leandro Manuel Godinho Real</strong>, tenho 21 anos e ajudo empresas de qualquer área a criar conteúdo para as redes sociais e a atrair mais clientes através dele.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Comecei a criar conteúdo em 2024, no YouTube. Tentei várias vezes e nenhum vídeo chegou a viralizar, mas foi nessa fase que aprendi o essencial: escrever roteiros, criar ganchos que prendem a atenção nos primeiros segundos e contar histórias que as pessoas querem ver até ao fim.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Em 2025 passei para o Instagram e pus em prática tudo o que tinha aprendido. Consegui viralizar o perfil <strong>Ana Luisa Fernandes</strong> (<strong>@analusaf.oficial</strong>), alcançando mais de <strong>30 mil seguidores</strong> e <strong>+245 623 visualizações</strong>.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Depois estagiei durante um mês na <strong>BS Investimentos</strong>. Ali vi de perto como as redes sociais funcionam para um negócio encontrar clientes e aprendi muito sobre criação de conteúdo. Foi aí que decidi usar esse conhecimento para ajudar outras empresas.
          </p>

          <div className="pt-gutter-sm flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-light-primary">O que faço pela tua empresa</h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Trato de todo o conteúdo, do início ao fim: planeio, crio os roteiros, gravo, edito, faço os flyers e publico. Fazemos isto sempre com o teu acompanhamento, e envio relatórios semanais e mensais para veres como as tuas redes estão a crescer.
            </p>
            <p className="font-body text-title-md text-light-on-surface pt-gutter-xs">
              Fala comigo e vamos pôr a tua marca a aparecer.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
