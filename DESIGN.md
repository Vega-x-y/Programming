---
name: Codexia
description: An operate-mode technical expedition journal for short, guided programming missions.
colors:
  deep-ink: "#101a3a"
  midnight-rail: "#111a38"
  secondary-ink: "#34405d"
  warm-graph-paper: "#f6f1e7"
  clean-paper: "#fffdf8"
  drafting-line: "#c8c1b4"
  signal-chartreuse: "#c8ff22"
  action-blue: "#285ae6"
  correction-red: "#e9573f"
typography:
  display:
    fontFamily: "Manrope Variable, Segoe UI, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.7rem)"
    fontWeight: 790
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope Variable, Segoe UI, sans-serif"
    fontSize: "clamp(1.25rem, 2.1vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Manrope Variable, Segoe UI, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope Variable, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Manrope Variable, Segoe UI, sans-serif"
    fontSize: "10px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.14em"
  mono:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.8
rounded:
  square: "0"
  nav: "12px"
  circle: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "26px"
components:
  button-mission:
    backgroundColor: "{colors.signal-chartreuse}"
    textColor: "{colors.deep-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "14px 18px"
    height: "48px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.action-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "11px"
  choice-default:
    backgroundColor: "{colors.clean-paper}"
    textColor: "{colors.deep-ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.square}"
    padding: "8px 12px"
    height: "48px"
  panel:
    backgroundColor: "{colors.clean-paper}"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.square}"
    padding: "16px"
  navigation-active:
    backgroundColor: "{colors.signal-chartreuse}"
    textColor: "{colors.deep-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.nav}"
    padding: "11px 10px"
---

# Design System: Codexia

## Overview

**Creative North Star: "The Operate-Mode Expedition Journal"**

Codexia feels like a field manual opened mid-expedition: warm graph paper, annotated measurements, clipped technical labels, and a dark equipment rail that is always ready for the next terrain change. It is practical before it is decorative. Every mark should help a beginner locate their language, understand the current layer of the curriculum, answer one small challenge, and read the result.

The visual hierarchy is durable and explicit: language → fundamentals or framework ("Outils & ORM" for SQL) → mission. The framework selector is an operational terrain switcher, not a promotional carousel. Across every terrain, the exercise loop remains recognizable: question, code, native radio choices, hint, correction, and XP.

**Key Characteristics:**

- Warm graph-paper workspace anchored by a persistent midnight navigation rail.
- Deep ink, one sharp chartreuse signal, and thin angular rules.
- Manrope for approachable interface hierarchy; JetBrains Mono for code, measurements, progress, and operational labels.
- Dense but legible panels that behave like pages, instruments, and log entries rather than floating consumer cards.
- Small rotations, outlined stamps, monograms, and route markers provide the expedition-journal signature.

## Colors

The palette combines archival paper and deep technical ink with chartreuse reserved for live progress, current position, and successful forward motion.

### Primary

- **Signal Chartreuse:** The scarce active-state signal for the brand mark, completed steps, progress fills, current plan markers, and mission actions whose terrain color resolves to the core accent.

### Secondary

- **Action Blue:** Interaction and keyboard-access color for links, secondary actions, selected answers, focus outlines, and informational terrain notes.
- **Correction Red:** Error, streak, and urgent feedback color; use it to explain a recoverable state, never as ambient decoration.

### Neutral

- **Deep Ink:** Primary text, structural strokes, active route markers, and the strongest inverse surface.
- **Midnight Rail:** Persistent navigation and code-window background, separating equipment and source material from the paper workspace.
- **Secondary Ink:** Supporting copy and metadata that must remain readable without competing with the main task.
- **Warm Graph Paper:** Page field and grid substrate; it carries the exploratory notebook atmosphere.
- **Clean Paper:** Panels, choices, and controls that need a quiet reading surface above the graph.
- **Drafting Line:** Secondary dividers and inactive boundaries; structural, never ornamental.

### Named Rules

**The Signal-Is-State Rule.** Chartreuse marks position, progress, completion, or the next decisive action; it does not wash large passive surfaces.

**The Terrain-Color Rule.** Language and framework colors identify the selected terrain in monograms, badges, and mission actions, while deep ink and paper preserve the shared learning loop.

## Typography

**Display Font:** Manrope Variable (with Segoe UI and sans-serif fallback)  
**Body Font:** Manrope Variable (with Segoe UI and sans-serif fallback)  
**Label/Mono Font:** JetBrains Mono (with monospace fallback)

**Character:** Manrope keeps the French learning interface clear and companionable while supporting a forceful, tightly tracked expedition headline. JetBrains Mono turns code, timing, progress, badges, and measurements into a consistent instrument language.

### Hierarchy

- **Display** (790, fluid 2.4rem–4.7rem, 0.98): One balanced page thesis per workspace view; its tight tracking supplies confidence without adding a separate display face.
- **Headline** (700, fluid 1.25rem–1.75rem, 1.2): Mission questions and the primary prompt inside a panel.
- **Title** (700, 19px, 1.2): Route and section headings; compact enough to coexist with measurements.
- **Body** (400, 15px, 1.5): Explanations and guidance, generally capped near 58 characters on wide screens.
- **Label** (800, 10px, 0.14em tracking, uppercase): Navigation groups and terse operational headings.
- **Mono** (500, 12px, 1.8): Code, answer text, identifiers, progress values, time estimates, and technical metadata.

### Named Rules

**The Instrument-Type Rule.** Use JetBrains Mono when content behaves like code, a coordinate, a measurement, an identifier, or a status readout; use Manrope for teaching and navigation prose.

## Layout

Desktop uses a fixed 260px language rail and a flexible workspace offset by that width. The workspace preserves a 24px graph grid and uses fluid side padding up to 66px. Its main task region pairs a flexible mission panel with a 270px field log, separated by 22px. At 1120px the rail contracts to 222px and the field log to 240px.

At 900px, the rail becomes an off-canvas 280px drawer with a scrim and focus-managed close behavior; a 58px sticky mobile header carries brand, menu, and XP. The content becomes one column, the framework terrain switcher scrolls horizontally, and the field log temporarily uses two columns. At 620px, the log and mission actions stack, secondary measurements recede, and workspace gutters narrow to 13px. Route diagrams retain their operational geometry through horizontal scrolling rather than illegible compression.

Use the 8/12/16/24/26px rhythm for control insets and panel spacing. Preserve a clear reading order even when wide operational tracks scroll independently.

**The Durable-Hierarchy Rule.** Every screen must make language, curriculum layer, and mission visible in that order; responsive changes may relocate the controls but must not flatten that hierarchy.

## Elevation & Depth

The system is flat by default. Paper color, graph lines, 1px ink rules, and inverse midnight surfaces establish layers. A restrained low shadow appears only on the active mission panel and decisive mission action; the mobile drawer receives a stronger directional shadow because it physically overlays the workspace.

### Shadow Vocabulary

- **Mission lift** (`0 14px 30px rgba(16, 26, 58, 0.08)`): Quiet separation for the current work surface.
- **Action lift** (`0 6px 14px rgba(16, 26, 58, 0.15)`): Resting depth for the validation action; strengthens on hover.
- **Drawer cast** (`16px 0 32px rgba(0, 0, 0, 0.25)`): Mobile-only directional depth for the open navigation rail.

### Named Rules

**The Flat-Until-Operational Rule.** Shadows communicate the current working surface, a decisive action, or a real overlay; they do not decorate ordinary containers.

## Shapes

Most surfaces and controls are square, clipped by crisp 1px rules. This angular construction makes panels feel drafted and inspectable. Rounded geometry is deliberately localized: 12px corners soften language items in the dark rail, while perfect circles identify avatars, route nodes, and tiny code-window indicators. Small one-degree rotations belong only to stamps, the brand mark, and progress annotations; they suggest handling without turning the interface playful or chaotic.

**The Angular-Page Rule.** Cards, choices, fields, switches, and buttons remain square; reserve circles for identity or path position and the 12px radius for rail navigation.

## Components

### Buttons

- **Shape:** Square and outlined with a 1px deep-ink rule.
- **Primary:** Uses the active terrain color with strong ink text, a minimum width of 205px, and a 14px by 18px inset. It lifts 2px on hover and becomes a neutral disabled slab when no answer can be validated.
- **Hover / Focus:** Hover strengthens the operational shadow; keyboard focus uses a 3px action-blue outline with a 3px offset. Reduced-motion preference collapses transitions.
- **Secondary:** Transparent paper, action-blue rule and type, full width where used in the field log; hover adds a pale blue wash.
- **Hint:** Text-like and blue with an icon. It reveals or hides help without competing with validation.

### Chips

- **Style:** Treat chips as stamps or measurements: thin outlined rectangles, terse mono text, and either clean paper or chartreuse for current progress.
- **State:** Terrain colors may fill compact monograms; active route or completion chips use chartreuse, not a generic pill treatment.

### Cards / Containers

- **Corner Style:** Square.
- **Background:** Clean paper above warm graph paper; midnight is reserved for code and navigation.
- **Shadow Strategy:** Flat at rest except for the active mission surface.
- **Border:** 1px deep ink for principal boundaries, drafting line for internal subdivisions.
- **Internal Padding:** Usually 16–26px, tightened to 13–18px on small screens.

### Inputs / Fields

- **Style:** Answer choices are native radio inputs wrapped by full-row clean-paper labels with a 1px neutral rule and a square mono key.
- **Focus:** Focus on the hidden native radio is surfaced on the full choice row with the standard action-blue outline.
- **Selected / Correct / Error:** Selection uses pale blue and an action-blue rule; correction uses pale green and an olive rule; error uses pale red and Correction Red. Status text always accompanies color.

### Navigation

The persistent left rail owns language navigation. Default items are transparent with cool light text; hover deepens the rail surface; active language uses its terrain color with deep-ink text. Each item combines a mono monogram, language name, progress percentage, and mini progress line. On mobile, the rail becomes a keyboard-operable drawer with a scrim, Escape handling, body scroll lock, and focus return.

### Terrain Switcher

This four-position control switches between fundamentals and three language-specific frameworks, or SQL tools and ORMs. It is an operational selector with shared borders and compact monograms. The active terrain inverts to deep ink; an optional description strip explains the selected framework below. On mobile it scrolls horizontally while preserving complete options.

### Mission Loop

All terrains reuse one sequence: question index and prompt, midnight code window, native-radio answer choices, optional hint, contextual correction, validation action, and XP result. Dynamic terrain color may identify the content, but component placement and feedback semantics stay stable so learners spend attention on the concept rather than relearning controls.

## Do's and Don'ts

### Do:

- **Do** preserve the language → fundamentals/framework → mission hierarchy in navigation, page context, and state changes.
- **Do** use chartreuse sparingly for current position, completion, progress, and forward action.
- **Do** pair every feedback color with clear text and an icon or boundary change.
- **Do** keep native radio semantics, visible keyboard focus, and reduced-motion behavior in the exercise loop.
- **Do** let wide route and terrain controls scroll on small screens when compression would damage comprehension.

### Don't:

- **Don't** turn framework selection into promotional cards or detach it from the active language.
- **Don't** replace the field-manual rules with soft floating cards, broad gradients, glass effects, or decorative pill overload.
- **Don't** use JetBrains Mono for teaching paragraphs or Manrope for source code and measurement readouts.
- **Don't** invent distinct exercise patterns per language; keep the question/code/radio/hint/correction/XP loop familiar.
- **Don't** use shadow where a paper change, inverse surface, or 1px structural rule already communicates the layer.
