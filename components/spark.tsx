import { useId } from 'react';

type SparkProps = {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
};

export default function Spark({ size = 24, className = "", style }: SparkProps) {                     
  const reactId = useId();
  const cleanId = reactId.replace(/:/g, ""); 
  const id = `spark-glow-${cleanId}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#f8fcab" />
          <stop offset="55%" stopColor="#cfd72a" />
          <stop offset="100%" stopColor="#cfd72a" />
        </radialGradient>
      </defs>
      <path
        d="M12 0C12 6.2 13.8 10.2 18 12C13.8 13.8 12 17.8 12 24C12 17.8 10.2 13.8 6 12C10.2 10.2 12 6.2 12 0Z"
        fill={`url(#${id})`}
      />
      <path
        d="M19.5 15C19.5 17.5 20.5 19 22.5 19.5C20.5 20 19.5 21.5 19.5 24C19.5 21.5 18.5 20 16.5 19.5C18.5 19 19.5 17.5 19.5 15Z"
        fill="#f8fcab"
      />
      <path
        d="M4.5 0C4.5 2.1 5.3 3.6 7.5 4C5.3 4.4 4.5 5.9 4.5 8C4.5 5.9 3.7 4.4 1.5 4C3.7 3.6 4.5 2.1 4.5 0Z"
        fill="#f8fcab"
      />
    </svg>
  );
}