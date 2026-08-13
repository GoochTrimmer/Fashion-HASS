export default function Hanko({ children, size = 52, className = "" }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border-2 border-hanko-bright text-hanko-bright font-body bg-hanko-bright/[0.08] relative z-[2] ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.26 }}
    >
      {children}
    </span>
  );
}
