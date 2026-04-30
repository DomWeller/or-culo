# Sistema de Design — Oráculo

> Documentação do conceito visual e regras de design do projeto.

## Conceito

**Nocturne — O Caderno do Astrônomo.**
Manuscrito alquímico do século XVII em diálogo com fine bookmaking contemporâneo. Cada página flui como página de livro impresso à noite: tipografia editorial monumental, ornamentos tipográficos reais, atmosfera silenciosa. **Sem caixas. Sem cards. Apenas tinta sobre papel escuro.**

Referências: Aesop (web), The Gentlewoman (editorial), MIT Press Mathematical Classics, Kelmscott Press.

---

## Paleta

Definida em CSS variables no `app/globals.css`.

| Token | Hex | Uso |
|---|---|---|
| `--ink` | `#0d0e14` | Fundo. Azul-meia-noite, levemente azulado para "alma" — não preto puro. |
| `--ink-deeper` | `#08090e` | Tons mais profundos (vinheta). |
| `--bone` | `#e8e3d3` | Texto principal. Creme osso quente, não branco. |
| `--bone-soft` | `#b5ad97` | Texto secundário e marginalia. |
| `--gold` | `#b8924a` | Acento. **Ouro envelhecido**, não amarelo gritante. |
| `--gold-deep` | `#8a6d35` | Small caps, folio. |
| `--gold-leaf` | `#d4ad60` | Estrelas da constelação (mais brilhante). |
| `--rule` | `rgba(232,227,211,0.14)` | Hairlines. |
| `--muted` | `#5a5347` | Placeholder, ícones inativos. |

**Princípio:** dourado é raro — usado como tinta de ouro real seria. Nunca preenche grandes áreas.

---

## Tipografia

Pareamento histórico: a família moderna pela elegância, a antiga pelo peso histórico.

| Fonte | Variável | Uso |
|---|---|---|
| **Cormorant Garamond** | `--font-serif` | Display + body. Pesos 300–700, regular e itálico. |
| **IM Fell English SC** | `--font-fell` | Small caps. Fundição inglesa de John Fell (Oxford, séc. XVII). |

**Hierarquia tipográfica:**

| Elemento | Tamanho | Peso/Estilo |
|---|---|---|
| Título principal (`Oráculo`) | 5.5–7.5rem | Cormorant italic 300 |
| Headers (Camada I, II, III) | 2.4–3.4rem | Cormorant italic 300 |
| Body (cartas) | 1.18–1.22rem | Cormorant 300, line-height 1.85 |
| Small caps (folio, labels) | 0.72rem | IM Fell English SC, letter-spacing 0.22em |
| Subtítulo italic | 1.4–1.5rem | Cormorant italic 300 |
| Drop cap (carta do futuro) | 5.6rem | Cormorant 400 normal, dourado, glow |

**Princípio:** corpo em itálico é reservado para a carta do futuro (peça poética). Razão e Emoção em romano.

---

## Ornamentos tipográficos

Apenas ornamentos **reais** de tipografia clássica — nunca emojis nem ícones modernos.

| Símbolo | Unicode | Uso |
|---|---|---|
| `⁂` | U+2042 (ASTERISM) | Divisor entre seções. Caractere literalmente nomeado "Asterism" pela Unicode, usado historicamente em livros impressos. |
| `—` | U+2014 (em-dash) | Pausa ritualística antes de frases ("— A decisão que pesa em você."). |
| **Drop cap** | CSS `:first-letter` | Apenas na carta do futuro. 5.6rem, dourado, com glow. |

**Folio editorial:** topo de cada página tem `ORÁCULO ─ I ─ MMXXVI` (small caps, dourado profundo) — replica running head de página de livro.

---

## Composição

- **Página 1 (`app/page.tsx`):** simétrica centrada, como portada de livro. Título monumental, asterismo, formulário invisível.
- **Página 2 (`app/resultado/page.tsx`):** simétrica com cascata vertical de 3 camadas, cada uma separada por asterismo.
- **Margens generosas:** `max-w-xl` (input) e `max-w-2xl` (resultado). Largura de leitura ótima `max-w-[58ch]` no corpo das cartas.
- **Espaçamento vertical:** `space-y-24` entre camadas, `mb-20`/`mb-24` para breath de seção.

---

## Atmosfera de fundo

Camadas sobrepostas (definidas em `globals.css`):

1. **Cor base:** `--ink`
2. **Gradient radial dourado** no topo (8% opacidade) — sugere fonte de luz acima
3. **Gradient radial preto** na base — peso visual
4. **Paper grain SVG** sobreposto em `mix-blend-mode: overlay` (55% opacidade) — textura de papel real
5. **Vinheta radial** nas bordas (rgba 0.55) — foca o olhar no centro

---

## Motion

**Princípios:**
- Animações **lentas** (1.6s–2s para entradas, 1000ms para hover).
- Curva: `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out cinematográfico).
- A espera é parte da experiência — nunca acelerar para conveniência.

**Animações nomeadas:**

| Nome | Duração | Uso |
|---|---|---|
| `ink-bleed` | 2s | Entrada de elementos: opacity 0→1 + translateY 10px→0 + blur 6px→0. Como tinta sendo absorvida pelo papel. |
| `estrela-twinkle` | 5.5s loop | Estrelas da constelação piscam dessincronizadas. |
| `ritual-respira` | 4.8s loop | Linha hairline da animação de espera respira (scaleX 0.15↔1). |
| `ritual-fade-loop` | 3.5s | Frases da espera trocam com blur+fade. |
| **Underline-grow** | 1000ms | Filete dourado cresce do centro no hover/focus de links e botões. |
| **Hairline focus** | 1000ms | Linha dourada cresce do centro abaixo do textarea quando ganha foco. |

**Cascata de revelação na página de resultado:**

| Elemento | Delay |
|---|---|
| Header | 0ms |
| Camada I (Razão) | 400ms |
| Camada II (Emoção) | 2200ms |
| Camada III (Carta do Futuro) | 4000ms |
| Botão "Guardar carta" | 5800ms |
| Asterismo final | 6400ms |
| Link "Nova consulta" | 6800ms |

---

## Componentes

| Componente | Responsabilidade |
|---|---|
| `Folio.tsx` | Running head editorial: `ORÁCULO ─ I ─ MMXXVI`. |
| `Constelacao.tsx` | SVG fixo no canto superior direito. 5 estrelas conectadas, twinkle dessincronizado. |
| `RitualAnimation.tsx` | Overlay full-screen durante chamada à API. Hairline respirando + asterismo + frases italic em loop. |
| `CartaVisual.tsx` | Apresenta uma das 3 camadas. Title em italic + small caps + corpo + asterismo. Variante `futuro` ativa drop cap. |
| `BotaoCompartilhar.tsx` | Botão sem caixa. Italic + underline-grow. Tenta `navigator.share`, fallback clipboard. |

---

## Acessibilidade

- `aria-live="polite"` no overlay de espera
- `role="status"` no overlay
- `role="alert"` em mensagens de erro
- `lang="pt-BR"` no `<html>`
- `aria-hidden` em ornamentos puramente decorativos (constelação, motes)
- Contrast ratio: `bone` sobre `ink` ≈ 11:1 (WCAG AAA para texto normal)
- `caret-color` será dourado para coerência (round 2)

---

## O que NÃO usar

- ❌ Emojis (usar Unicode tipográfico apenas: `⁂`, `—`, `…`, glifos alquímicos)
- ❌ Cards/caixas com `border-radius` ou `shadow` (tudo flui como texto)
- ❌ Cores fora da paleta (cinzas neutros, roxos, azuis fora de `--ink`)
- ❌ Sans-serif para body (apenas IM Fell SC para small caps)
- ❌ Animações rápidas (<700ms) — quebram o ritmo do ritual
- ❌ Botões com fundo sólido — sempre transparentes com filete

---

## Round 2 (próximas elevações planejadas)

1. **Constelação Lyra real** (lira de Orfeu — narrativa apropriada a oráculos) com Vega como estrela âncora
2. **Glifos alquímicos** acima de cada camada: ☉ (Sol = Razão), ☽ (Lua = Emoção), ✶ (Estrela = Futuro)
3. **OpenType swashes** ativos na Cormorant (`font-feature-settings: "swsh", "ss01"`)
4. **Caret dourado** no textarea (`caret-color: var(--gold)`)
5. **Asterismo central com respiração ambiente** na home (sempre pulsando, muito devagar)
6. **3–4 motes de luz dourada** estáticos como poeira em candelabro
7. **Marginalia romana** (i. ii. iii.) na lateral das camadas no desktop
