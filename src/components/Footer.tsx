export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background/40">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p>
            <span className="font-semibold text-foreground">Cuida tu Negocio</span> · Ciberseguridad simple para
            microcomercios.
          </p>
          <p className="text-xs">Identificar · Proteger · Recuperar</p>
        </div>
      </div>
    </footer>
  );
}
