interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "h-11 w-11" }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="48" height="48" rx="24" fill="#7B4400" />
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="22"
        stroke="#FFB875"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M15 13.5C15 12.1193 16.1193 11 17.5 11H28.25C28.913 11 29.5489 11.2634 30.0178 11.7322L33.2678 14.9822C33.7366 15.4511 34 16.087 34 16.75V34.5C34 35.8807 32.8807 37 31.5 37H17.5C16.1193 37 15 35.8807 15 34.5V13.5Z"
        fill="#FFF8F5"
      />
      <path
        d="M28.5 11.2V15.5C28.5 16.3284 29.1716 17 30 17H33.8"
        stroke="#7B4400"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M19.5 21.5H29.5M19.5 26H26.5"
        stroke="#7B4400"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="28.5" cy="30.5" r="3.5" fill="#AA6820" />
      <path
        d="M19.5 30.5H23"
        stroke="#376476"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
