import { PageTitle } from '../../ui/PageTitle/PageTitle';

export function HomePage() {
  return (
    <section className="flex max-w-reading flex-col items-start gap-3">
      <PageTitle>Seguimiento de entrenamientos</PageTitle>
      <p className="text-base leading-relaxed text-muted">
        Registra tus sesiones y sigue tu progreso semana a semana. Pronto podrás ver aquí tus entrenamientos.
      </p>
    </section>
  );
}
