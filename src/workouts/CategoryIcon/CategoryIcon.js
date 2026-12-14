import { getCategoryIconKey } from '../getCategoryIconKey';

const GLYPHS = {
  cardio: <path d="M3 12h4l2-6 4 12 2-6h6" />,
  fuerza: <path d="M2 9v6M5 7v10M19 7v10M22 9v6M5 12h14" />,
  flexibilidad: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v6M12 13l-4 6M12 13l4 6M6 10h12" />
    </>
  ),
  hiit: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  movilidad: (
    <>
      <path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5" />
      <path d="M18 3v4h-4M6 21v-4h4" />
    </>
  ),
  default: <circle cx="12" cy="12" r="8" />,
};

export function CategoryIcon(props) {
  const key = getCategoryIconKey(props.category);

  return (
    <svg
      role="img"
      aria-hidden="true"
      data-icon={key}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      {GLYPHS[key]}
    </svg>
  );
}
