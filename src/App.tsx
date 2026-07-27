import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  ShoppingCart,
  BookOpen,
  Plus,
  Minus,
  Check,
  Trash2,
  RefreshCw,
  Copy,
  ChevronRight,
  Search,
} from "lucide-react";
import {
  RECIPES,
  GOALS,
  MEAL_META,
  MEAL_NAME,
  DAYS,
  DAYS_SHORT,
  CAT_ORDER,
  type Recipe,
} from "@/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import { Thumb } from "@/components/Cover";
import { ThemeToggle } from "@/components/ThemeToggle";

/* ---------------- helpers ---------------- */

function nf(x: number) {
  if (Number.isInteger(x)) return String(x);
  return String(Math.round(x * 10) / 10).replace(".", ",");
}

const norm = (x: string) =>
  x
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

const PLURAL: Record<string, string> = {
  fatia: "fatias",
  dente: "dentes",
  lata: "latas",
  punhado: "punhados",
  pote: "potes",
};

function qtyLabel(q: number | null, u: string) {
  if (q == null) return "a gosto";
  if (u === "un") return nf(q) + " un";
  const unit = q > 1 && PLURAL[u] ? PLURAL[u] : u;
  return nf(q) + " " + unit;
}

const slotKey = (w: number, d: number, m: string) => `${w}-${d}-${m}`;

const hasIng = (r: Recipe, kws: string[]) =>
  r.ing.some((i) => kws.some((k) => i[2].includes(k)));

const MEAT = [
  "frango",
  "peru",
  "patinho",
  "carne",
  "salmão",
  "tilápia",
  "atum",
  "camarão",
];

type TypeKey =
  | "todos"
  | "frango"
  | "carne"
  | "peixe"
  | "ovo"
  | "veg"
  | "tiktok"
  | "mealprep";

function matchType(r: Recipe, t: TypeKey): boolean {
  switch (t) {
    case "todos":
      return true;
    case "frango":
      return hasIng(r, ["frango", "peru"]);
    case "carne":
      return hasIng(r, ["patinho", "carne"]);
    case "peixe":
      return hasIng(r, ["salmão", "tilápia", "atum", "camarão"]);
    case "ovo":
      return hasIng(r, ["ovo", "clara"]) && !hasIng(r, MEAT);
    case "veg":
      return !hasIng(r, MEAT);
    case "tiktok":
      return !!r.tag?.includes("TikTok");
    case "mealprep":
      return !!r.tag?.includes("Meal prep");
  }
}

/* ---------------- persistent state ---------------- */

interface Sel {
  id: string;
  s: number;
}
interface PlanState {
  weeks: 1 | 2;
  week: number;
  day: number;
  plan: Record<string, Sel>;
  shopScope: "week" | "all";
  checked: Record<string, boolean>;
}

const DEFAULT_STATE: PlanState = {
  weeks: 1,
  week: 0,
  day: 0,
  plan: {},
  shopScope: "week",
  checked: {},
};

function usePersistent<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? { ...initial, ...JSON.parse(s) } : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
  }, [key, value]);
  return [value, setValue] as const;
}

/* ---------------- macro chips ---------------- */

function MacroChips({
  kcal,
  p,
  c,
  f,
}: {
  kcal: number;
  p: number;
  c: number;
  f: number;
}) {
  const chip =
    "rounded-md border bg-secondary px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-muted-foreground";
  return (
    <div className="flex flex-wrap gap-1.5">
      <span className={cn(chip, "font-semibold text-foreground")}>
        {kcal} kcal
      </span>
      <span
        className={cn(
          chip,
          "border-primary/35 bg-primary/10 font-medium text-primary"
        )}
      >
        P <b className="font-bold">{p}g</b>
      </span>
      <span className={chip}>C {c}g</span>
      <span className={chip}>G {f}g</span>
    </div>
  );
}

/* ---------------- meters ---------------- */

const METERS = [
  { key: "kcal", label: "Calorias", goal: GOALS.kcal, unit: "" },
  { key: "protein", label: "Proteína", goal: GOALS.protein, unit: "g" },
  { key: "carb", label: "Carbo", goal: GOALS.carb, unit: "g" },
  { key: "fat", label: "Gordura", goal: GOALS.fat, unit: "g" },
] as const;

type Totals = { kcal: number; protein: number; carb: number; fat: number };

function Meters({ totals }: { totals: Totals }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {METERS.map((m) => {
        const val = Math.round(totals[m.key]);
        const pct = Math.min(100, Math.round((val / m.goal) * 100));
        const over = (m.key === "kcal" || m.key === "fat") && val > m.goal;
        const indicator =
          m.key === "protein"
            ? "bg-gradient-to-r from-primary to-lime-bright"
            : over
              ? "bg-amber"
              : "bg-lime";
        return (
          <div key={m.key}>
            <div className="mb-1.5 flex items-baseline justify-between gap-1.5">
              <span className="text-[11px] font-semibold text-muted-foreground">
                {m.label}
              </span>
              <span className="font-mono text-[12px] tabular-nums">
                {val}
                <span className="text-faint">
                  {" "}
                  / {m.goal}
                  {m.unit}
                </span>
              </span>
            </div>
            <Progress value={pct} indicatorClassName={indicator} />
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- stepper ---------------- */

function Stepper({
  value,
  onDec,
  onInc,
  suffix = " porç.",
}: {
  value: number;
  onDec: () => void;
  onInc: () => void;
  suffix?: string;
}) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-full border">
      <button
        onClick={onDec}
        className="flex h-7 w-7 items-center justify-center bg-secondary hover:bg-accent"
        aria-label="Diminuir"
      >
        <Minus className="size-3.5" />
      </button>
      <span className="min-w-[52px] text-center font-mono text-xs tabular-nums">
        {nf(value)}
        {suffix}
      </span>
      <button
        onClick={onInc}
        className="flex h-7 w-7 items-center justify-center bg-secondary hover:bg-accent"
        aria-label="Aumentar"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}

/* ---------------- recipe row (compacto) ---------------- */

function RecipeRow({
  recipe,
  onClick,
}: {
  recipe: Recipe;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center gap-3 rounded-xl border bg-card p-2.5 text-left transition hover:border-primary/50 hover:shadow-sm"
    >
      <Thumb recipe={recipe} size="md" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-1.5">
          <h3 className="text-sm font-semibold leading-snug tracking-tight">
            {recipe.name}
          </h3>
          {recipe.tag && (
            <span className="mt-px shrink-0 rounded-full border border-amber/40 bg-amber/10 px-1.5 py-px font-mono text-[9px] font-semibold uppercase text-amber">
              {recipe.tag}
            </span>
          )}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 font-mono text-[11px] tabular-nums text-muted-foreground">
          <span>
            <b className="font-semibold text-foreground">{recipe.kcal}</b> kcal
          </span>
          <span className="font-semibold text-primary">P {recipe.p}</span>
          <span>C {recipe.c}</span>
          <span>G {recipe.f}</span>
        </div>
      </div>
      <ChevronRight className="size-4 shrink-0 text-faint transition group-hover:text-primary" />
    </button>
  );
}

/* ---------------- recipe preview (hover) ---------------- */

function RecipePreview({ recipe }: { recipe: Recipe }) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center gap-2.5">
        <Thumb recipe={recipe} size="md" />
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-tight">{recipe.name}</p>
          <p className="mt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
            {recipe.kcal} kcal · P {recipe.p} · C {recipe.c} · G {recipe.f}
          </p>
        </div>
      </div>
      <div>
        <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
          Ingredientes
        </p>
        <p className="text-[12px] leading-relaxed text-muted-foreground">
          {recipe.ing
            .map((i) =>
              i[0] == null ? i[2] : `${qtyLabel(i[0], i[1])} ${i[2]}`
            )
            .join(" · ")}
        </p>
      </div>
      <div>
        <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
          Modo de preparo
        </p>
        <ol className="flex flex-col gap-1">
          {recipe.steps.map((st, i) => (
            <li
              key={i}
              className="flex gap-1.5 text-[12px] leading-snug text-muted-foreground"
            >
              <span className="font-mono font-semibold text-primary">
                {i + 1}.
              </span>
              <span>{st}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ---------------- recipe detail (dentro do dialog) ---------------- */

function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const [s, setS] = useState(1);
  return (
    <>
      <DialogHeader>
        <div className="flex items-center gap-3">
          <Thumb recipe={recipe} size="lg" />
          <div className="min-w-0">
            <DialogTitle className="truncate">{recipe.name}</DialogTitle>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-faint">
                {MEAL_NAME[recipe.meal]}
              </span>
              {recipe.tag && <Badge variant="tag">{recipe.tag}</Badge>}
            </div>
          </div>
        </div>
      </DialogHeader>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        <MacroChips
          kcal={Math.round(recipe.kcal * s)}
          p={Math.round(recipe.p * s)}
          c={Math.round(recipe.c * s)}
          f={Math.round(recipe.f * s)}
        />
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed pt-3">
          <span className="text-xs font-semibold text-muted-foreground">
            Fazer para
          </span>
          <Stepper
            value={s}
            onDec={() => setS((v) => Math.max(1, v - 1))}
            onInc={() => setS((v) => Math.min(8, v + 1))}
          />
        </div>
        <p className="mb-2 mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
          Ingredientes
        </p>
        <ul className="flex flex-col gap-1">
          {recipe.ing.map(([q, u, n], idx) => (
            <li key={idx} className="flex items-baseline gap-2 text-[13px]">
              <span className="min-w-[80px] font-mono font-semibold tabular-nums text-primary">
                {q == null ? "a gosto" : qtyLabel(q * s, u)}
              </span>
              <span className="text-muted-foreground">{n}</span>
            </li>
          ))}
        </ul>
        <p className="mb-2 mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
          Modo de preparo
        </p>
        <ol className="flex flex-col gap-2 pb-2">
          {recipe.steps.map((st, idx) => (
            <li
              key={idx}
              className="relative pl-8 text-[13px] leading-relaxed text-muted-foreground"
            >
              <span className="absolute left-0 top-0 flex size-5 items-center justify-center rounded-full border bg-secondary font-mono text-[11px] font-semibold text-primary">
                {idx + 1}
              </span>
              {st}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

/* ---------------- App ---------------- */

const TYPE_FILTERS: { key: TypeKey; label: string }[] = [
  { key: "todos", label: "Tudo" },
  { key: "frango", label: "🍗 Frango" },
  { key: "carne", label: "🥩 Carne" },
  { key: "peixe", label: "🐟 Peixe" },
  { key: "ovo", label: "🥚 Ovo" },
  { key: "veg", label: "🌱 Veg" },
  { key: "tiktok", label: "📱 TikTok" },
  { key: "mealprep", label: "🍱 Meal prep" },
];

const MEAL_FILTERS: [string, string][] = [
  ["all", "Todas"],
  ["cafe", "Café"],
  ["almoco", "Almoço"],
  ["lanche", "Lanche"],
  ["janta", "Janta"],
];

export default function App() {
  const [state, setState] = usePersistent<PlanState>(
    "prep30-react-v1",
    DEFAULT_STATE
  );
  const [picker, setPicker] = useState<string | null>(null);
  const [detail, setDetail] = useState<Recipe | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const [mealFilter, setMealFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<TypeKey>("todos");
  const [query, setQuery] = useState("");

  function showToast(msg: string) {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  }

  const recipeById = useMemo(
    () => Object.fromEntries(RECIPES.map((r) => [r.id, r])),
    []
  );

  function dayTotals(w: number, d: number): Totals {
    const t: Totals = { kcal: 0, protein: 0, carb: 0, fat: 0 };
    for (const m of MEAL_META) {
      const sel = state.plan[slotKey(w, d, m.id)];
      if (!sel) continue;
      const r = recipeById[sel.id];
      if (!r) continue;
      const s = sel.s || 1;
      t.kcal += r.kcal * s;
      t.protein += r.p * s;
      t.carb += r.c * s;
      t.fat += r.f * s;
    }
    return t;
  }

  const dayHasFood = (w: number, d: number) =>
    MEAL_META.some((m) => state.plan[slotKey(w, d, m.id)]);

  function setSel(mealId: string, recipeId: string) {
    const k = slotKey(state.week, state.day, mealId);
    setState((prev) => ({
      ...prev,
      plan: { ...prev.plan, [k]: { id: recipeId, s: prev.plan[k]?.s ?? 1 } },
    }));
  }
  function changeServings(mealId: string, delta: number) {
    const k = slotKey(state.week, state.day, mealId);
    setState((prev) => {
      const cur = prev.plan[k];
      if (!cur) return prev;
      const s = Math.min(6, Math.max(1, (cur.s || 1) + delta));
      return { ...prev, plan: { ...prev.plan, [k]: { ...cur, s } } };
    });
  }
  function removeSel(mealId: string) {
    const k = slotKey(state.week, state.day, mealId);
    setState((prev) => {
      const plan = { ...prev.plan };
      delete plan[k];
      return { ...prev, plan };
    });
  }

  interface AggItem {
    q: number | null;
    u: string;
    n: string;
    cat: string;
  }
  const shopItems = useMemo<AggItem[]>(() => {
    const weeks =
      state.shopScope === "all"
        ? Array.from({ length: state.weeks }, (_, i) => i)
        : [state.week];
    const map: Record<string, AggItem> = {};
    for (const w of weeks) {
      for (let d = 0; d < 7; d++) {
        for (const m of MEAL_META) {
          const sel = state.plan[slotKey(w, d, m.id)];
          if (!sel) continue;
          const r = recipeById[sel.id];
          if (!r) continue;
          const s = sel.s || 1;
          for (const [q, u, n, cat] of r.ing) {
            if (q == null) {
              const key = "free|" + n;
              if (!map[key]) map[key] = { q: null, u: "", n, cat };
            } else {
              const key = n + "|" + u;
              if (!map[key]) map[key] = { q: 0, u, n, cat };
              map[key].q = (map[key].q as number) + q * s;
            }
          }
        }
      }
    }
    return Object.values(map);
  }, [state.plan, state.shopScope, state.week, state.weeks, recipeById]);

  function toggleChecked(id: string) {
    setState((prev) => ({
      ...prev,
      checked: { ...prev.checked, [id]: !prev.checked[id] },
    }));
  }

  function copyList() {
    if (!shopItems.length) {
      showToast("Nada pra copiar ainda");
      return;
    }
    let txt = "🛒 Lista de compras — Prep\n\n";
    for (const cat of CAT_ORDER) {
      const list = shopItems
        .filter((i) => i.cat === cat)
        .sort((a, b) => a.n.localeCompare(b.n));
      if (!list.length) continue;
      txt += cat.toUpperCase() + "\n";
      for (const it of list)
        txt += `- ${it.n} — ${it.q == null ? "a gosto" : qtyLabel(it.q, it.u)}\n`;
      txt += "\n";
    }
    navigator.clipboard
      .writeText(txt)
      .then(() => showToast("Lista copiada! ✓"))
      .catch(() => showToast("Não consegui copiar"));
  }

  const filteredRecipes = useMemo(() => {
    const q = norm(query.trim());
    return RECIPES.filter(
      (r) =>
        (mealFilter === "all" || r.meal === mealFilter) &&
        matchType(r, typeFilter) &&
        (!q || norm(r.name).includes(q))
    );
  }, [mealFilter, typeFilter, query]);

  const weekAvg = useMemo(() => {
    let sumK = 0,
      sumP = 0,
      days = 0;
    for (let d = 0; d < 7; d++) {
      if (!dayHasFood(state.week, d)) continue;
      const t = dayTotals(state.week, d);
      sumK += t.kcal;
      sumP += t.protein;
      days++;
    }
    return {
      days,
      k: days ? Math.round(sumK / days) : 0,
      p: days ? Math.round(sumP / days) : 0,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.plan, state.week]);

  const todayTotals = dayTotals(state.week, state.day);
  const shopCount = shopItems.length;

  return (
    <div className="min-h-svh">
      <header className="mx-auto max-w-5xl px-5 pb-4 pt-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Meal prep · planejador de 30 dias
            </p>
            <h1 className="max-w-2xl text-balance text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-5xl">
              Sua <span className="text-primary">semana</span> montada,
              <br />a lista de compras pronta.
            </h1>
          </div>
          <ThemeToggle />
        </div>
        <p className="mt-3 max-w-[60ch] text-[15px] text-muted-foreground sm:text-base">
          Monte o cardápio de cada dia escolhendo entre {RECIPES.length}{" "}
          receitas de alta proteína e baixa caloria. O app soma seus macros,
          calcula a média da semana e gera a lista de compras somando tudo.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "23 anos · 1,77 m · 77,8 kg",
            "Gordura 23,2% · magra 59,8 kg",
            "Meta ~1.900 kcal",
            "Proteína ~160 g",
          ].map((c) => (
            <span
              key={c}
              className="rounded-full border bg-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground"
            >
              {c}
            </span>
          ))}
        </div>
      </header>

      <Tabs defaultValue="plan" className="mx-auto max-w-5xl gap-0 px-5">
        <div className="sticky top-0 z-40 -mx-5 mb-6 border-b bg-background/85 px-5 backdrop-blur">
          <TabsList className="mx-auto w-full max-w-5xl">
            <TabsTrigger value="plan">
              <CalendarDays className="size-4" /> Planejar semana
            </TabsTrigger>
            <TabsTrigger value="shop">
              <ShoppingCart className="size-4" /> Lista de compras
              <Badge variant="secondary" className="ml-1">
                {shopCount}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="recipes">
              <BookOpen className="size-4" /> Receitas
              <Badge variant="secondary" className="ml-1">
                {RECIPES.length}
              </Badge>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* ---------- PLAN ---------- */}
        <TabsContent value="plan" className="pb-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-faint">
                Plano
              </span>
              <div className="inline-flex gap-1 rounded-full border bg-secondary p-0.5">
                {[1, 2].map((w) => (
                  <button
                    key={w}
                    onClick={() =>
                      setState((p) => ({
                        ...p,
                        weeks: w as 1 | 2,
                        week: w === 1 ? 0 : p.week,
                      }))
                    }
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[13px] font-semibold transition",
                      state.weeks === w
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground"
                    )}
                  >
                    {w} semana{w > 1 ? "s" : ""}
                  </button>
                ))}
              </div>
              {state.weeks === 2 && (
                <div className="inline-flex gap-1 rounded-full border bg-secondary p-0.5">
                  {[0, 1].map((w) => (
                    <button
                      key={w}
                      onClick={() => setState((p) => ({ ...p, week: w }))}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-[13px] font-semibold transition",
                        state.week === w
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground"
                      )}
                    >
                      Semana {w + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (confirm("Limpar todo o plano?"))
                  setState((p) => ({ ...p, plan: {}, checked: {} }));
              }}
            >
              <RefreshCw className="size-3.5" /> Limpar
            </Button>
          </div>

          <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
            {DAYS_SHORT.map((dn, i) => {
              const active = state.day === i;
              const has = dayHasFood(state.week, i);
              return (
                <button
                  key={i}
                  onClick={() => setState((p) => ({ ...p, day: i }))}
                  className={cn(
                    "relative min-w-[62px] flex-1 rounded-xl border bg-card px-1.5 py-2.5 text-center transition hover:border-border",
                    active && "border-primary ring-1 ring-primary"
                  )}
                >
                  {has && (
                    <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-lime-bright" />
                  )}
                  <span className="block text-[13px] font-bold">{dn}</span>
                  <span className="mt-0.5 block font-mono text-[10px] text-faint">
                    dia {i + 1}
                  </span>
                </button>
              );
            })}
          </div>

          <Card className="mt-4 p-4">
            <div className="mb-3.5 flex items-baseline justify-between gap-2">
              <span className="text-[15px] font-bold tracking-tight">
                {DAYS[state.day]}
              </span>
              <span className="font-mono text-xs text-faint">
                {state.weeks === 2 ? `Semana ${state.week + 1} · ` : ""}total do
                dia
              </span>
            </div>
            <Meters totals={todayTotals} />
          </Card>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {MEAL_META.map((m) => {
              const sel = state.plan[slotKey(state.week, state.day, m.id)];
              const r = sel ? recipeById[sel.id] : null;
              const s = sel?.s ?? 1;
              return (
                <Card key={m.id} className="min-h-[116px] gap-2.5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
                      {m.name}
                    </span>
                    {r?.tag && <Badge variant="tag">{r.tag}</Badge>}
                  </div>
                  {!r ? (
                    <button
                      onClick={() => setPicker(m.id)}
                      className="flex flex-1 items-center justify-center rounded-xl border border-dashed py-3.5 text-[13px] font-semibold text-muted-foreground transition hover:border-primary hover:text-primary"
                    >
                      <Plus className="mr-1 size-4" /> Escolher{" "}
                      {m.name.toLowerCase()}
                    </button>
                  ) : (
                    <>
                      <div className="flex items-center gap-3">
                        <Thumb recipe={r} size="sm" />
                        <h3 className="text-[15px] font-bold leading-tight tracking-tight">
                          {r.name}
                        </h3>
                      </div>
                      <MacroChips
                        kcal={Math.round(r.kcal * s)}
                        p={Math.round(r.p * s)}
                        c={Math.round(r.c * s)}
                        f={Math.round(r.f * s)}
                      />
                      <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                        <Stepper
                          value={s}
                          onDec={() => changeServings(m.id, -1)}
                          onInc={() => changeServings(m.id, 1)}
                        />
                        <div className="flex gap-1.5">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPicker(m.id)}
                          >
                            Trocar
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 hover:border-destructive hover:text-destructive"
                            onClick={() => removeSel(m.id)}
                            aria-label="Remover"
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </div>
                    </>
                  )}
                </Card>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border bg-secondary px-4 py-3 text-[13px] text-muted-foreground">
            {weekAvg.days === 0 ? (
              "Nenhum dia montado ainda nesta semana. Escolha um dia acima e comece a montar as refeições."
            ) : (
              <>
                Média dos{" "}
                <b className="font-mono text-foreground">{weekAvg.days}</b>{" "}
                dia(s) montado(s):{" "}
                <b className="font-mono text-foreground">{weekAvg.k}</b> kcal ·{" "}
                <b className="font-mono text-foreground">{weekAvg.p} g</b> de
                proteína por dia.
              </>
            )}
          </div>
        </TabsContent>

        {/* ---------- SHOP ---------- */}
        <TabsContent value="shop" className="pb-24">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-faint">
                Comprar para
              </span>
              <div className="inline-flex gap-1 rounded-full border bg-secondary p-0.5">
                {(
                  [
                    ["week", "Semana atual"],
                    ["all", "Todo o plano"],
                  ] as const
                ).map(([k, label]) => (
                  <button
                    key={k}
                    onClick={() => setState((p) => ({ ...p, shopScope: k }))}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[13px] font-semibold transition",
                      state.shopScope === k
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={copyList}>
              <Copy className="size-3.5" /> Copiar lista
            </Button>
          </div>

          {shopCount === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Monte pelo menos uma refeição na aba <b>Planejar semana</b> pra
              gerar a lista de compras.
            </p>
          ) : (
            CAT_ORDER.map((cat) => {
              const list = shopItems
                .filter((i) => i.cat === cat)
                .sort((a, b) => a.n.localeCompare(b.n));
              if (!list.length) return null;
              return (
                <div key={cat} className="mb-6">
                  <h3 className="mb-2 border-b pb-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                    {cat} <span className="text-faint">· {list.length}</span>
                  </h3>
                  <ul>
                    {list.map((it) => {
                      const id = (it.n + "|" + it.u).replace(
                        /[^a-zA-Z0-9]/g,
                        "_"
                      );
                      const done = !!state.checked[id];
                      return (
                        <li
                          key={id}
                          onClick={() => toggleChecked(id)}
                          className="flex cursor-pointer items-center gap-3 border-b py-2.5 last:border-0"
                        >
                          <span
                            className={cn(
                              "flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition",
                              done
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border"
                            )}
                          >
                            {done && <Check className="size-3.5" />}
                          </span>
                          <span
                            className={cn(
                              "flex-1 text-sm",
                              done && "text-faint line-through"
                            )}
                          >
                            {it.n}
                          </span>
                          <span className="font-mono text-[13px] tabular-nums text-muted-foreground">
                            {it.q == null ? "a gosto" : qtyLabel(it.q, it.u)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })
          )}
        </TabsContent>

        {/* ---------- RECIPES ---------- */}
        <TabsContent value="recipes" className="pb-24">
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar receita pelo nome…"
              className="w-full rounded-lg border bg-card py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-faint focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="mb-2.5 flex flex-wrap gap-2">
            {MEAL_FILTERS.map(([k, label]) => (
              <button
                key={k}
                onClick={() => setMealFilter(k)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition",
                  mealFilter === k
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:border-border"
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mb-4 flex flex-wrap gap-2">
            {TYPE_FILTERS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTypeFilter(t.key)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold transition",
                  typeFilter === t.key
                    ? "border-foreground bg-foreground text-background"
                    : "bg-card text-muted-foreground hover:border-border"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <p className="mb-3 font-mono text-xs text-faint">
            {filteredRecipes.length} receita(s)
          </p>

          {filteredRecipes.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Nenhuma receita com esses filtros. Tente limpar a busca.
            </p>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {filteredRecipes.map((r) => (
                <RecipeRow key={r.id} recipe={r} onClick={() => setDetail(r)} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Picker dialog */}
      <Dialog open={picker !== null} onOpenChange={(o) => !o && setPicker(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{picker ? MEAL_NAME[picker] : ""}</DialogTitle>
            <DialogDescription>
              Toque numa receita para adicionar ao dia.
            </DialogDescription>
          </DialogHeader>
          <div className="grid min-h-0 flex-1 gap-2 overflow-y-auto p-4 sm:grid-cols-2">
            {picker &&
              RECIPES.filter((r) => r.meal === picker).map((r) => (
                <HoverCard key={r.id} openDelay={120} closeDelay={60}>
                  <HoverCardTrigger asChild>
                    <div>
                      <RecipeRow
                        recipe={r}
                        onClick={() => {
                          setSel(picker, r.id);
                          setPicker(null);
                        }}
                      />
                    </div>
                  </HoverCardTrigger>
                  <HoverCardContent
                    side="right"
                    align="start"
                    className="max-h-[70vh] w-80 overflow-y-auto"
                  >
                    <RecipePreview recipe={r} />
                  </HoverCardContent>
                </HoverCard>
              ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Detail dialog */}
      <Dialog open={detail !== null} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent>
          {detail && <RecipeDetail key={detail.id} recipe={detail} />}
        </DialogContent>
      </Dialog>

      {/* Toast */}
      <div
        className={cn(
          "fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background shadow-lg transition-all",
          toast
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        )}
      >
        {toast}
      </div>
    </div>
  );
}
