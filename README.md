# 🥗 Prep — Planejador de dieta da semana

Site para montar o cardápio da semana com receitas de **alta proteína e baixa
caloria**, ver os macros ao vivo contra uma meta e gerar a **lista de compras
automática**.

**No ar:** https://gabrieldallape.github.io/meal-prep-fit/

## O que faz

- **📅 Planejar semana** — monte 1 ou 2 semanas, escolhendo 1 receita por
  refeição (café, almoço, lanche, janta). O painel soma calorias, proteína,
  carbo e gordura do dia contra a meta e mostra a média da semana. Multiplicador
  de porções por refeição.
- **🛒 Lista de compras** — soma os ingredientes de tudo que foi planejado (já
  ajustado pelas porções), agrupado por seção do mercado. Marque itens e copie a
  lista com um clique.
- **📖 Receitas** — catálogo com **112 receitas**, filtrável por refeição e por
  tipo (🍗 frango, 🥩 carne, 🐟 peixe, 🥚 ovo, 🌱 vegetariano, 📱 TikTok,
  🍱 meal prep). Cada uma com medidas exatas, preparo em passos e multiplicador.

Tema claro/escuro e todo o estado salvo no navegador.

## Metas embutidas

Calibradas para o perfil-alvo (~77,8 kg, 23,2% de gordura, foco em secar sem
perder músculo): **~1.900 kcal/dia** e **~160 g de proteína/dia**. Ajuste em
`src/data.ts` (`GOALS`).

## Stack

React + TypeScript + Vite · Tailwind CSS v4 · **shadcn/ui** (Radix) · lucide-react.

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy (GitHub Pages)

O site é servido pela branch `gh-pages`. Para republicar após mudanças:

```bash
npm run build
npx gh-pages -d dist
```

> As receitas são um ponto de partida; os valores nutricionais são estimativas
> por porção e não substituem orientação de nutricionista.
