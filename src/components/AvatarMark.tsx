"use client";

interface AvatarMarkProps {
  size?: number;
  className?: string;
}

/**
 * Illustrated face badge logo (cropped from user-supplied portrait).
 */
export default function AvatarMark({
  size = 30,
  className = "",
}: AvatarMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: "#F9DF5B",
        border: "1px solid var(--arch-border-strong)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-avatar.jpg?v=2"
        alt=""
        width={size}
        height={size}
        className="w-full h-full object-cover select-none"
        draggable={false}
      />
    </span>
  );
}
