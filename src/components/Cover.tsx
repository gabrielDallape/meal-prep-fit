import type { Recipe } from "@/data";
import { cn } from "@/lib/utils";

export function coverBG(h: number) {
  return `linear-gradient(135deg, hsl(${h} 62% 56%), hsl(${(h + 32) % 360} 66% 42%))`;
}

const sizes = {
  big: "h-32 text-[58px]",
  pick: "h-24 text-[44px]",
  sm: "h-12 w-12 shrink-0 rounded-xl text-[26px]",
} as const;

export function Cover({
  recipe,
  size = "big",
  hideTag = false,
  className,
}: {
  recipe: Recipe;
  size?: keyof typeof sizes;
  hideTag?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        sizes[size],
        className
      )}
      style={{ background: coverBG(recipe.hue) }}
    >
      <div
        className="absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,.22) 1.5px, transparent 1.6px)",
          backgroundSize: size === "sm" ? "9px 9px" : "15px 15px",
        }}
      />
      {!hideTag && recipe.tag && (
        <span className="absolute left-2.5 top-2.5 z-10 rounded-full border border-white/35 bg-black/40 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
          {recipe.tag}
        </span>
      )}
      <span
        className="relative leading-none"
        style={{ filter: "drop-shadow(0 3px 7px rgba(0,0,0,.28))" }}
      >
        {recipe.emoji}
      </span>
    </div>
  );
}
