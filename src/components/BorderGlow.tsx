import {
  type CSSProperties,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
} from "react";
import "./BorderGlow.css";

type BorderGlowProps = {
  children: ReactNode;
  className?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  fillOpacity?: number;
};

type GlowStyle = CSSProperties & Record<`--${string}`, string | number>;

const positions = [
  "80% 55%", "69% 34%", "8% 6%", "41% 38%",
  "86% 85%", "82% 18%", "51% 4%",
];
const colorMap = [0, 1, 2, 0, 1, 2, 1];

function parseHSL(value: string) {
  const match = value.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  return match
    ? { h: Number(match[1]), s: Number(match[2]), l: Number(match[3]) }
    : { h: 354, s: 92, l: 60 };
}

function buildStyle(
  glowColor: string,
  intensity: number,
  colors: string[],
): GlowStyle {
  const { h, s, l } = parseHSL(glowColor);
  const vars: GlowStyle = {};
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const suffixes = ["", "-60", "-50", "-40", "-30", "-20", "-10"];
  opacities.forEach((opacity, index) => {
    vars[`--glow-color${suffixes[index]}`] =
      `hsl(${h}deg ${s}% ${l}% / ${Math.min(opacity * intensity, 100)}%)`;
  });
  positions.forEach((position, index) => {
    const color = colors[Math.min(colorMap[index], colors.length - 1)];
    vars[`--gradient-${index + 1}`] =
      `radial-gradient(at ${position}, ${color} 0px, transparent 52%)`;
  });
  vars["--gradient-base"] = `linear-gradient(${colors[0]} 0 100%)`;
  return vars;
}

export default function BorderGlow({
  children,
  className = "",
  edgeSensitivity = 30,
  glowColor = "354 92 60",
  backgroundColor = "#0d080a",
  borderRadius = 16,
  glowRadius = 30,
  glowIntensity = 1,
  coneSpread = 24,
  animated = false,
  colors = ["#ff263e", "#ff6840", "#72101d"],
  fillOpacity = 0.26,
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback((event: React.PointerEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = x - cx;
    const dy = y - cy;
    const kx = dx === 0 ? Number.POSITIVE_INFINITY : cx / Math.abs(dx);
    const ky = dy === 0 ? Number.POSITIVE_INFINITY : cy / Math.abs(dy);
    const edge = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    card.style.setProperty("--edge-proximity", (edge * 100).toFixed(3));
    card.style.setProperty("--cursor-angle", `${angle.toFixed(3)}deg`);
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!animated || !card) return;
    let frame = 0;
    const started = performance.now();
    card.classList.add("sweep-active");
    const tick = (now: number) => {
      const progress = Math.min((now - started) / 2400, 1);
      const proximity = Math.sin(progress * Math.PI) * 78;
      card.style.setProperty("--edge-proximity", proximity.toFixed(2));
      card.style.setProperty("--cursor-angle", `${110 + progress * 355}deg`);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else card.classList.remove("sweep-active");
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      card.classList.remove("sweep-active");
    };
  }, [animated]);

  const style: GlowStyle = {
    "--card-bg": backgroundColor,
    "--edge-sensitivity": edgeSensitivity,
    "--border-radius": `${borderRadius}px`,
    "--glow-padding": `${glowRadius}px`,
    "--cone-spread": coneSpread,
    "--fill-opacity": fillOpacity,
    ...buildStyle(glowColor, glowIntensity, colors),
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`border-glow-card ${className}`.trim()}
      style={style}
    >
      <span className="edge-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  );
}
