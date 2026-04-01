type LogoProps = {
  size?: "default" | "small";
  variant?: "dark" | "light";
};

export default function Logo({ size = "default", variant = "light" }: LogoProps) {
  const textSize = size === "small" ? "text-sm" : "text-lg";
  const textColor = variant === "light" ? "text-white" : "text-slate-900";

  return (
    <span className={`font-bold ${textSize} ${textColor}`}>Claude Course</span>
  );
}
