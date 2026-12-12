type CardProps = {
  children: React.ReactNode;
  className?: string;
  texture?: boolean;
  id?: string;
};

export default function Card({
  children,
  className = "",
  texture = false,
  id,
}: CardProps) {
  return (
    <div
      id={id}
      className={`reveal pebble border-2 border-primary bg-white p-6 shadow-[6px_6px_0_0_rgba(207,0,94,0.55)] ${
        texture ? "console-texture" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
