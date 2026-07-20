interface SectionDividerProps {
  /**
   * Tailwind text color class that becomes the divider fill.
   * Match this to the background color of the section that follows it,
   * e.g. 'text-white', 'text-gray-50', 'text-gray-950'.
   */
  color: string;
  /**
   * Flip the wave vertically if you want the fold/tear to point the other way.
   */
  flip?: boolean;
}

/**
 * A reusable paper-torn / wave divider that sits between page sections.
 * It uses the following section's color as a wave shape over the previous
 * section, giving a premium, layered "page" feel without heavy animations.
 */
export default function SectionDivider({ color, flip = false }: SectionDividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${color} ${flip ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-16 md:h-24 lg:h-28"
      >
        <path
          fill="currentColor"
          d="M0,60 C360,110 720,10 1080,60 C1260,90 1380,40 1440,60 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}
