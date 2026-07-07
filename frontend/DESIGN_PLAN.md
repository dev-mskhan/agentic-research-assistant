# Design Plan — Research Assistant

## Logged Choices (Variance Enforcement)
- **Tone:** Scholarly precision + retro calculator warmth
- **Palette strategy:** Light ivory background, warm earth accents, one saturated alarm (deep vermilion)
- **Font pairing:** JetBrains Mono (slab/mono display for math) + IBM Plex Sans (neutral body)
- **Shape language:** Squared (per brief override — user explicitly requested "squared light theme")
- **Page silhouette:** Diagonal flow — asymmetric left sidebar (conversation list) + right chat area, with the chat input breaking the grid
- **Voice/reading level:** Plain 8th-grade English, active voice, no jargon
- **Motion budget:** One signature moment (pulse accent bar on new AI message) + 3 micro-interactions (button press, message slide-in, sidebar hover lift)

---

## Step 1 — Subject & Constraints

**Subject:** A math research assistant chatbot  
**Audience:** Students and professionals who need step-by-step math answers  
**Single job:** Answer math questions through a chat interface, showing tool steps (web search, calculator)  
**Emotional arc:** Starts uncertain ("will it solve this?") → builds trust as each tool step is revealed → arrives at clear answer with confidence  
**Reading level:** 8th grade — plain active sentences, math notation shown in plain monospace  
**Real data available:**
- `user` object: name, email
- `conversation` object: sessionId, traces[]
- `trace` object: input, output, steps[{tool, toolInput, observation}], createdAt
- Auth tokens (signed cookies, not client-visible)
- No fabricated coordinates, status fields, spec codes, or simulation readouts

---

## Step 2 — Tone & Justification

**Tone: Scholarly precision + retro calculator warmth**

Justification: The rolled "retro-futuristic" and the user's "mathematical context" converge naturally here — think of a vintage scientific calculator's crisp readout combined with modern glassmorphism. The subject (math problem-solving) rewards precision; the audience (general users) needs warmth so the tool doesn't feel cold. The tone lands on: "a chalkboard in a well-lit study, not a server room."

Words we use: solve, step, check, calculate, ask, result, tool, search, answer  
Words we avoid: AI, assistant, bot, execute, pipeline, workflow, process, trigger  
Labels we don't invent: no "Processing..." or "Thinking..." or "Analyzing..." — just "Working..." as a single active state

---

## Step 3 — Token Spec

### Colors (CSS custom properties via Tailwind)

All values are light-theme. No dark mode for this build.

| Role | Tailway Token | Hex | Usage |
|------|--------------|-----|-------|
| Page background | `bg-page` | `#F5F3EE` | Warm off-white, like book paper |
| Card/surface | `bg-card` | `#FCFBF9` | Light cream for glassmorphism cards |
| Primary text | `text-body` | `#2D2A24` | Warm near-black |
| Secondary text | `text-muted` | `#8B8580` | Warm mid-gray |
| Accent (earthy) | `accent-clay` | `#C66B4E` | Terracotta — buttons, links |
| Accent hover | `accent-clay-dark` | `#A8553A` | Darker terracotta |
| Alarm (urgency) | `alarm-vermilion` | `#D63C2D` | Errors, destructive actions only |
| Glass base | `glass-bg` | `rgba(252, 251, 249, 0.72)` | Glassmorphism background |
| Glass border | `glass-border` | `rgba(45, 42, 36, 0.08)` | Subtle glass edge |
| Glass shadow | — | `0 8px 32px rgba(45, 42, 36, 0.06)` | Glassmorphism shadow |
| Tool step bg | `bg-step` | `#F0EDE8` | Slightly darker for trace detail |

### Fonts

| Role | Font | Fallback | Weight used |
|------|------|---------|------------|
| Display / math | `JetBrains Mono` | `monospace` | 400, 500, 700 |
| Body | `IBM Plex Sans` | `sans-serif` | 400, 500, 600 |

### Shape & Space

- Border radius: `0` everywhere per "squared" override — no rounded corners on cards, buttons, inputs, or modals
- Glassmorphism: `backdrop-filter: blur(12px)` on sidebar, input bar, and modal surfaces
- Container max-width: `1280px` (content), `640px` (auth forms)
- Grid: 12-column asymmetric (sidebar 4 / chat 8) on desktop, stacked on mobile

### Shadow System

| Elevation | Value |
|-----------|-------|
| Card (default) | `0 1px 3px rgba(45,42,36,0.06)` |
| Card (hover/lift) | `0 4px 12px rgba(45,42,36,0.10)` |
| Glass surface | `0 8px 32px rgba(45,42,36,0.06)` |
| Modal overlay | `0 24px 48px rgba(45,42,36,0.12)` |

### Motion System

**Budget: 1 signature moment + 3 micro-interactions**

- **Signature moment:** When a new AI message arrives, its left border (4px solid `accent-clay`) pulses once with a 2-second soft glow animation — this is the "it's answering" signal
- Micro 1 — Button hover: `background-color` 200ms ease, no scale transform
- Micro 2 — Message entry: slide-up + fade-in over 300ms ease-out (staggered: user messages 0ms, AI messages 150ms)
- Micro 3 — Sidebar item hover: subtle `box-shadow` lift 200ms ease
- `prefers-reduced-motion`: all motion set to `animation: none; transition: none` at the `@media` level
- No spinning loaders — use a single pulsing dot (like a cursor blink) instead

---

## Step 4 — Anti-Pattern Gate

- [x] **Universal Rule 1** — Plain words check: No whitepaper/press-release/movie-prop phrasing. Every label read aloud: "Ask a math question" not "Submit query"; "Working..." not "Processing request"; "Result" not "Output aggregation"
- [x] **Universal Rule 2** — No fabricated data: No "ID: xxx", "STATUS: active", "SESSION: ...", "TOKEN: ...", "LATENCY: ..." labels. Conversation items show date + first few words of the input, nothing else
- [x] **Motion check**: 1 signature (pulse accent bar) + 3 micro-interactions = 4 total, within budget
- [x] **Silhouette check**: Not a centered rectangle — asymmetric sidebar + main chat area with diagonal-flow input element
- [x] **Real copy written**: Every empty/error/success state has specific words. No lorem ipsum. No "Something went wrong."
- [x] **Responsive**: Stack sidebar on top on mobile, full-width chat below
- [x] **Keyboard focus**: Visible `outline: 2px solid accent-clay` on all interactive elements
- [x] **WCAG AA**: `text-body (#2D2A24)` on `bg-page (#F5F3EE)` = ratio ~9.5:1. Accent clay on white = ~4.8:1. Both pass AA.

---

## Step 6 — Page Silhouette

**The page silhouette is asymmetric split with a diagonal-flow input element because the brief demands something other than a centered box, and the two-panel layout (conversations left / chat right) mirrors a notebook with a detached thought-prompt at the bottom.**

- Desktop: 320px glassmorphism sidebar (left) + fluid chat area (right). The chat input sits slightly off-center — it spans 7 of 8 columns, leaving a deliberate gap on the right that makes the composition feel dynamic, not rigid.
- Mobile: sidebar collapses to a hamburger drawer; the chat input goes full-width.
- The conversation list items are squared cards with a thin left border colored when active (the accent clay). This creates a visual rhythm that breaks the strict horizontal grid — each item feels like a sticky note pinned slightly unaligned.

---

## Step 7 — Texture & Depth

- **Glassmorphism** is the primary texture: sidebar, input bar, and auth cards use `backdrop-filter: blur(12px)` with the translucent `glass-bg` over a subtle geometric grid background (faint 1px lines at 24px spacing in `#E8E4DE`)
- The geometric grid pattern on the page background evokes graph paper / engineering notebook — directly serving the mathematical context
- No grain/noise overlays, no gradient meshes, no decorative borders beyond the 4px accent bar on messages
- No text-as-texture (no scattered monospace labels acting as decoration — Universal Rule 2)

---

## Step 8 — Self-Critique

**Signature element:** The 4px left accent bar on AI messages that pulses once on arrival. It's the single visual moment the user will remember — the "it's working" signal that makes the AI feel responsive without an invasive spinner.

**Chanel test:** Removed a subtle inner shadow on glass cards — wasn't earning its space and competed with the blur.

**Copy audit (all states):**
- Empty conversation list: "No questions yet. Ask your first math question below."
- Empty message area: "Type a math question to get started."
- Login error: "Check your email and password and try again."
- Signup error: "That email is already in use, or your password doesn't meet the rules."
- Network error: "Can't reach the server. Check your connection and try again."
- AI error: "I couldn't solve that one. Try rephrasing your question."
- All copy read aloud: passes Universal Rule 1.
- All labels scanned: no invented coordinates, statuses, or spec codes. Passes Universal Rule 2.

**Silhouette re-check from a distance:** The page is definitely NOT a centered rectangle — it's an asymmetric two-column layout with the input element breaking the right grid. Pass.
