export function Footer() {
  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-gutter-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
        <p className="font-body text-label-sm text-light-on-surface-variant">
          © 2026 LEANDRO MANUEL GODINHO REAL — PORTFÓLIO SOCIAL MEDIA
        </p>
        <a
          href="#hero"
          className="font-body text-label-sm text-light-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          Voltar ao topo
        </a>
      </div>
    </footer>
  );
}
