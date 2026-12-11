"use client";

interface AvatarMarkProps {
  size?: number;
  className?: string;
}

/**
 * Monochrome illustrated close-up face badge matched to the #FAFAF5 / #292D22 / #77834B / #EDF0E1 palette.
 */
export default function AvatarMark({ size = 28, className = "" }: AvatarMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`rounded-full shrink-0 ${className}`}
    >
      <defs>
        <clipPath id="avatar-face-clip">
          <circle cx="32" cy="32" r="30" />
        </clipPath>
      </defs>

      {/* Soft pale sage-cream backing with olive ring */}
      <circle cx="32" cy="32" r="31" fill="#EDF0E1" stroke="#77834B" strokeWidth="1.6" />

      <g clipPath="url(#avatar-face-clip)">
        {/* Minimal neck hint at bottom edge */}
        <path
          d="M25 53V65H39V53"
          fill="#FAFAF5"
          stroke="#292D22"
          strokeWidth="2.2"
        />

        {/* Ears */}
        <circle
          cx="14.5"
          cy="34"
          r="4"
          fill="#FAFAF5"
          stroke="#292D22"
          strokeWidth="2.2"
        />
        <circle
          cx="49.5"
          cy="34"
          r="4"
          fill="#FAFAF5"
          stroke="#292D22"
          strokeWidth="2.2"
        />

        {/* Face */}
        <path
          d="M15 31C15 19.5 22 12 32 12C42 12 49 19.5 49 31C49 43 41.5 53 32 53C22.5 53 15 43 15 31Z"
          fill="#FAFAF5"
          stroke="#292D22"
          strokeWidth="2.4"
        />

        {/* Bold moss-charcoal swept hair */}
        <path
          d="M13.5 31C12.5 18 20.5 7.5 33 7.5C44.5 7.5 51.5 16 50.5 30.5C49 24.5 46 21 41.5 19.8C36 18.2 31.5 21.5 26 22.2C20.5 22.8 16.5 25.5 13.5 31Z"
          fill="#292D22"
        />
        <path
          d="M22 14.5C27 10.5 35 10 41 12.5"
          stroke="#FAFAF5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Eyebrows */}
        <path
          d="M22 28.5C23.8 27.4 26.2 27.4 28 28.3"
          stroke="#292D22"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M36 28.3C37.8 27.4 40.2 27.4 42 28.5"
          stroke="#292D22"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <circle cx="25" cy="33.2" r="2.1" fill="#292D22" />
        <circle cx="39" cy="33.2" r="2.1" fill="#292D22" />

        {/* Subtle nose */}
        <path
          d="M32 34.5L31 39.2L33.2 39.8"
          stroke="#292D22"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Friendly confident smile */}
        <path
          d="M26.8 44.2C29.4 46.6 34.6 46.6 37.2 44.2"
          stroke="#292D22"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
