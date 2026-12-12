export default function AstronautAvatar({
  size = 36,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="19" fill="#ffe6e8" stroke="#cf005e" strokeWidth="2" />
      <circle cx="20" cy="21" r="12" fill="#f5f5f5" stroke="#cf005e" strokeWidth="2" />
      <circle cx="20" cy="20" r="8.5" fill="#cf005e" opacity="0.08" />
      <path
        d="M13 22c1.8 3 4.2 4.5 7 4.5s5.2-1.5 7-4.5"
        stroke="#cf005e"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="16.5" cy="18.5" r="1.6" fill="#cf005e" />
      <circle cx="23.5" cy="18.5" r="1.6" fill="#cf005e" />
      <path
        d="M9 19c-1.8 0-3-1.2-3-2.6S7.2 13.8 9 13.8"
        stroke="#cf005e"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M31 19c1.8 0 3-1.2 3-2.6S32.8 13.8 31 13.8"
        stroke="#cf005e"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="15" cy="13" r="1.4" fill="#cfd72a" />
    </svg>
  );
}
