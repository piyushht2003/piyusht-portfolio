"use client";

interface MarginNoteProps {
  text: string;
  className?: string;
  rotate?: number;
}

export default function MarginNote({
  text,
  className = "",
  rotate = -3,
}: MarginNoteProps) {
  return (
    <div
      aria-hidden="true"
      className={`hidden xl:flex flex-col items-start absolute left-[calc(100%+28px)] w-44 pointer-events-none select-none ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <span
        className="font-hand text-[17px] leading-snug tracking-wide"
        style={{ color: "var(--arch-text-muted)" }}
      >
        {text}
      </span>
      <svg
        width="36"
        height="22"
        viewBox="0 0 36 22"
        fill="none"
        className="mt-1 -ml-3 opacity-65"
        style={{ color: "var(--arch-accent)" }}
      >
        <path
          d="M34 3C22 3 13 8 4 17"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M4 11.5V17.5H10"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
