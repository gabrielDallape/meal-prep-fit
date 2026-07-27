import type { Recipe } from "@/data";
import { cn } from "@/lib/utils";

// Cor por TIPO DE REFEIÇÃO — sistema coeso, não aleatório por receita.
const MEAL_HUE: Record<string, number> = {
  cafe: 34, // âmbar
  almoco: 96, // verde
  lanche: 320, // uva
  janta: 202, // petróleo
};

const sizes = {
  lg: "size-16 rounded-2xl text-4xl",
  md: "size-11 rounded-xl text-2xl",
  sm: "size-11 rounded-xl text-2xl",
} as const;

export function Thumb({
  recipe,
  size = "md",
  className,
}: {
  recipe: Recipe;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const h = MEAL_HUE[recipe.meal] ?? 96;
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center border",
        sizes[size],
        className
      )}
      style={{
        background: `color-mix(in srgb, hsl(${h} 55% 48%) 14%, var(--card))`,
        borderColor: `color-mix(in srgb, hsl(${h} 55% 48%) 26%, var(--border))`,
      }}
    >
      <span className="leading-none">{recipe.emoji}</span>
    </div>
  );
}
