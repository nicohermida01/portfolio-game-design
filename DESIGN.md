---
name: Nico Hermida Portfolio
description: Page mode of a fullstack developer portfolio, graphite ground lit by one violet source.
colors:
  graphite: "#08090b"
  graphite-raised: "#0d0e12"
  panel-tint: "rgba(255, 255, 255, 0.025)"
  hairline: "rgba(255, 255, 255, 0.08)"
  hairline-strong: "rgba(255, 255, 255, 0.15)"
  ink: "#f3f4f6"
  ink-muted: "#a3a8b2"
  ink-faint: "#7d838e"
  signal-violet: "#7c6cff"
  violet-haze: "#b3a8ff"
  live-green: "#4ade80"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.5rem, 6.2vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  display-close:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.6vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body-lg:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: "Geist Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  inset: "6px"
  chip: "9px"
  control: "11px"
  window: "12px"
  tile: "14px"
  frame: "16px"
  card: "18px"
  project: "22px"
  panel: "30px"
  pill: "999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  card: "28px"
  gutter: "32px"
  gutter-mobile: "20px"
  block: "56px"
  stage: "72px"
  hero-top: "104px"
  section: "160px"
  section-mobile: "112px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "#ffffff"
    textColor: "{colors.graphite}"
  button-ghost:
    backgroundColor: "rgba(255, 255, 255, 0.03)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "46px"
  button-ghost-hover:
    backgroundColor: "rgba(255, 255, 255, 0.07)"
  nav-pill:
    backgroundColor: "rgba(255, 255, 255, 0.02)"
    rounded: "{rounded.pill}"
    padding: "4px"
  nav-link:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  nav-link-active:
    backgroundColor: "rgba(255, 255, 255, 0.07)"
    textColor: "{colors.ink}"
  locale-switch:
    backgroundColor: "rgba(255, 255, 255, 0.02)"
    rounded: "{rounded.chip}"
    padding: "3px"
  locale-option-active:
    backgroundColor: "rgba(255, 255, 255, 0.09)"
    textColor: "{colors.ink}"
    rounded: "{rounded.inset}"
    padding: "4px 9px"
  chip:
    backgroundColor: "rgba(255, 255, 255, 0.02)"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.chip}"
    padding: "6px 12px"
  tag:
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  badge-accent:
    backgroundColor: "rgba(124, 108, 255, 0.1)"
    textColor: "{colors.violet-haze}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  card-timeline:
    backgroundColor: "{colors.panel-tint}"
    rounded: "{rounded.card}"
    padding: "28px"
  card-project:
    rounded: "{rounded.project}"
    padding: "28px"
  window-frame:
    backgroundColor: "{colors.graphite-raised}"
    rounded: "{rounded.window}"
  callout-achievement:
    backgroundColor: "rgba(124, 108, 255, 0.07)"
    rounded: "{rounded.window}"
    padding: "14px 16px"
  contact-link:
    backgroundColor: "rgba(8, 9, 11, 0.6)"
    rounded: "{rounded.tile}"
    padding: "16px 18px"
---

# Design System: Nico Hermida Portfolio

## Overview

**Creative North Star: "One Light in the Graphite Room"**

The page is a near-black graphite room drawn in hairlines, lit by a single violet source. Everything structural is white at low alpha: borders, panel tints, grid lines. Everything that glows is violet: the bloom behind the hero, the halo under the primary button, the cursor spotlight on panels, the timeline fill, the contact light rising from below. The finish target is the Linear / Vercel / Raycast standard played straight: real product screenshots in framed app windows lead, decoration never stands in for proof.

Density is generous and calm. Sections sit 160px apart, content runs in a 1200px column, and type is large, tight-tracked Geist set in near-white over muted grey prose. Motion is a single ease-out-expo curve used for entrances (word-by-word blur-in, rises, clip wipes) and for scroll-linked state (the hero window flattening from a 22deg tilt, the timeline rail filling). Everything respects reduced motion by dropping travel and keeping fades.

**Key Characteristics:**
- Graphite ground, hairline white-alpha borders, flat tonal panels.
- Exactly one hue of light (violet) used as glow, halo, focus and fill, never as a flat surface color.
- Real product screenshots in window frames with a mono URL bar.
- Geist for everything, Geist Mono for machine text (URLs, dates, hosts, locale codes).
- Pill and soft-rounded geometry; radii grow with the size of the container.
- Ease-out-expo motion; content visible without JavaScript, entrances opt in.

## Colors

A graphite neutral ramp with white-alpha structure and one violet light source; green appears only as a live-status signal.

### Primary
- **Signal Violet** (`signal-violet`): the light source. Used as radial glows (hero bloom at 0.28 alpha, contact bloom at 0.42), the primary button's under-halo, the timeline fill gradient end, active timeline nodes, the caret, text selection (0.4 alpha), badge and achievement-callout tints (0.07 to 0.35 alpha).
- **Violet Haze** (`violet-haze`): the lit edge of the violet. Focus rings, the cursor-spotlight rim, the hairline highlight across the top of project cards, badge text, the spark icon, and the bright start of the timeline fill.

### Tertiary
- **Live Green** (`live-green`): only the pulsing availability dot in the header. Never decorative.

### Neutral
- **Graphite** (`graphite`): page ground; also the text color on the inverted primary button.
- **Graphite Raised** (`graphite-raised`): the inside of window frames behind screenshots.
- **Panel Tint** (`panel-tint`): flat fill of timeline cards; sibling alphas 0.02 to 0.04 fill chips, nav, locale switch, icon wells and ghost buttons.
- **Hairline** (`hairline`): the default 1px border on every panel, nav, chip, divider and rail.
- **Hairline Strong** (`hairline-strong`): borders on window frames, thumbnails, ghost buttons, and hover states of hairline elements.
- **Ink** (`ink`): headings, active nav, button and handle text.
- **Ink Muted** (`ink-muted`): body prose, lede, sub-heads, dates, tags, labels.
- **Ink Faint** (`ink-faint`): inactive locale options and the facts-line dot separators only.

### Named Rules
**The One Light Rule.** Violet is light, not paint. It appears as glow, halo, rim, tint (at most 0.1 alpha as a fill) or a thin line; no surface is ever filled with solid violet.

**The White-Alpha Structure Rule.** Every border and panel fill is white at low alpha over graphite (0.02 to 0.15), never a new grey hex. Hover steps up one alpha notch.

## Typography

**Display Font:** Geist (with ui-sans-serif, system-ui, -apple-system, Segoe UI)
**Body Font:** Geist
**Label/Mono Font:** Geist Mono (with ui-monospace, SF Mono, Menlo)

**Character:** One neutral grotesque carries the whole voice at weight 600 for headings and 400/500 for prose and controls; the mono is reserved for text a machine would print.

### Hierarchy
- **Display** (600, clamp 2.5rem to 5.5rem, 1.02): the hero headline, max 17ch, balanced, revealed word by word. On phones it drops to clamp(2.35rem, 10.5vw, 3rem), left-aligned.
- **Display Close** (600, clamp 2.75rem to 5.5rem, 1.0): the contact heading only.
- **Headline** (600, clamp 2rem to 3.25rem, 1.08): section headings (h2), inside a 720px section head.
- **Title** (600, clamp 1.75rem to 2.25rem, 1.1): project names.
- **Title Small** (600, 22px, 1.25): timeline roles and the mobile menu links (500).
- **Body Large** (400, 18px, 1.65): lede, section subs, contact body; 16.5px on phones. Lede max 62ch.
- **Body** (400, 16px, 1.6 to 1.7): descriptions, max 52ch (projects) and 68ch (timeline).
- **Label** (500, 14 to 15px): buttons, nav links, project link, contact handles.
- **Caption** (400/500, 12.5 to 13px): tags, badges, status, footer, contact labels.
- **Mono** (400, 12 to 13px, letter-spacing 0.02 to 0.04em): window URL bar, project host, timeline dates, EN/ES options.

### Named Rules
**The Tight Display Rule.** Tracking tightens as size grows: -0.04em to -0.045em at display, -0.035em headline, -0.03em title, -0.02em title small, -0.01em brand and stack titles. Body is never tracked.

**The Machine Text Rule.** Geist Mono is only for literal machine strings (URLs, hosts, dates, locale codes). Prose and headings never use it.

## Layout

A centered 1200px column with 32px gutters (20px under 900px). The hero is full-bleed and centered on desktop, left-aligned on phones. Sections are separated by 160px of top padding (112px on phones) with a 40px scroll margin under the 64px sticky header (60px on phones). A section head is capped at 720px; content follows 48 to 56px below it.

Projects alternate a 7fr / 5fr split with the media side flipping each row, 56px gap. The timeline is a 150px date column, a 1px rail at 175px, and a card column. The stack is a 280px title column against a wrapping chip row, rows divided by hairlines. Contact links run three equal columns. At 900px everything collapses to a single column: the nav and status hide behind a 38px menu button that opens a full-height clip-wipe sheet, CTAs become a two-up grid at 50px tall, the timeline rail moves to the left edge.

Spacing steps observed in use: 4, 8, 12, 16, 24, 28, 32, 56, 72, 104, 160px. Card interiors are 28px (20px timeline cards and 14px project cards on phones).

## Elevation & Depth

Surfaces are flat tonal panels separated by hairlines; depth comes from light, not lift. Shadows exist in two roles only: violet halos that read as emitted light, and deep black drop shadows under the framed screenshots that read as physical objects. Panels themselves carry no drop shadow. The sticky header becomes frosted glass (graphite at 0.72 alpha, 16px blur, 150% saturation) once the page scrolls.

### Shadow Vocabulary
- **Primary halo** (`0 1px 0 rgba(255,255,255,0.4) inset, 0 8px 24px -8px rgba(124,108,255,0.55)`): the primary button at rest; hover grows to `0 12px 36px -8px` at 0.8 alpha.
- **Hero window** (`0 0 0 1px rgba(0,0,0,0.6), 0 -20px 80px -20px rgba(124,108,255,0.45), 0 50px 120px -30px rgba(0,0,0,0.9)`): the featured screenshot, lit violet from behind and above.
- **Window drop** (`0 24px 60px -24px rgba(0,0,0,0.85)`): project screenshot frames.
- **Rail glow** (`0 0 12px rgba(124,108,255,0.6)`): the timeline fill.
- **Node ring** (`0 0 0 4px rgba(124,108,255,0.18)`): a timeline node once its entry is in view.
- **Logo ring** (`0 0 0 1px hairline-strong`): the brand mark.

### Named Rules
**The Light-Not-Lift Rule.** Panels never gain a drop shadow on hover. Interactive panels respond with the cursor spotlight (a 520px violet fill at 0.1 alpha plus a 360px violet-haze rim) and a border step, not elevation.

## Shapes

Soft rounded rectangles whose radius scales with the container: 6px for inset items inside a control, 9px chips and locale switch, 10 to 11px buttons and icon wells, 12px windows and callouts, 14px contact tiles, 16px hero window, 18px timeline cards, 22px project cards, 30px for the contact panel. Navigation, tags, badges and status dots are full pills or circles. Every container border is 1px. Screenshots are clipped by their window frame; the hero window fades out at the fold through a bottom mask. The hero carries a 72px hairline grid masked to a soft ellipse.

## Components

### Buttons
Confident and inverted: the primary is a near-white slab that glows violet underneath.
- **Shape:** gently rounded (`rounded.control`), 46px tall (50px on phones), 20px side padding, 10px icon gap, label 15px/500.
- **Primary:** ink fill, graphite text, violet halo shadow. Hover goes pure white and the halo grows; the arrow icon nudges 3px right.
- **Ghost:** 0.03 white fill, hairline-strong border, ink text. Hover lifts fill to 0.07 and border to 0.24; the download icon nudges 2px down.
- **Focus:** 2px violet-haze outline at 3px offset, 8px radius (global rule for every focusable element).

### Chips and Tags
- **Chip (stack):** 9px radius, hairline border, 0.02 fill, 14px ink-muted text; hover goes ink, hairline-strong, 0.05 fill.
- **Tag (project and role tech):** pill, hairline border, no fill, 12.5px ink-muted.
- **Badge:** pill, violet border at 0.35, violet fill at 0.1, violet-haze text at 12.5px/500. Used once per project for its status.

### Cards / Containers
- **Project card:** 22px radius, hairline border, 28px padding; background layers a 1px violet-haze highlight line across the top edge, a faint violet radial at the top, and a white 0.03-to-0.008 vertical gradient. Hover zooms the screenshot to 1.035 and turns on the spotlight.
- **Timeline card:** 18px radius, hairline border, panel-tint fill, 28px padding, spotlight on hover.
- **Achievement callout:** 12px radius, violet border at 0.22 over violet fill at 0.07, 14px 16px padding, spark icon in violet-haze.
- **Contact panel:** 30px radius, hairline border, 104px 64px 72px padding, a violet bloom rising from below as it enters.

### Navigation
- **Header:** 64px sticky, three-column grid (brand, centered nav, status plus locale). Transparent at top, frosted after scroll.
- **Nav:** a pill track (hairline border, 0.02 fill, 4px padding) holding pill links at 14px ink-muted; active link gets a 0.07 white fill and ink text.
- **Locale switch:** segmented control, 9px track, 6px options, Geist Mono 12px/500, active option at 0.09 white.
- **Status:** 13px ink-muted text with a 7px live-green dot pulsing a ring every 2.4s.
- **Mobile:** 38px menu button with two bars that cross into an X; the sheet wipes down via clip-path with 22px/500 links divided by hairlines.

### Window Frame (signature)
A screenshot of a real shipped product inside an app window: hairline-strong border, graphite-raised interior, a 38px bar with a centered mono URL pill (lock icon plus host). On the hero it stands tilted back in perspective (1800px; rotateX 22deg and scale 0.9 at rest, 14deg and 0.94 on phones) and flattens to 0deg and scale 1 as the page scrolls. In project cards the screenshot wipes down from the top on entry.

### Timeline Rail (signature)
A 1px hairline rail with a violet-haze-to-violet fill that scales with scroll progress, glowing, and 11px nodes that light up violet as each entry enters.

### Motion
One curve, `cubic-bezier(0.16, 1, 0.3, 1)`, for every entrance and spatial change; plain `ease` at 0.2s for color and border hovers, 0.35s for the spotlight fade. Entrances: headline words blur in from 12px blur and 0.3em below, staggered 45ms; lede, CTAs and facts rise 14px at 0.55s, 0.68s, 0.8s; reveal blocks rise 28px over 0.9s; timeline entries slide 16px in from the rail. Entrances only apply after mount (`.pp-js`), so content is visible without script. Under reduced motion all travel, tilt and wipes are removed and only 0.4s opacity fades remain.

## Do's and Don'ts

### Do:
- **Do** draw structure in white alpha over graphite: 0.08 hairlines, 0.15 strong borders, 0.02 to 0.04 fills.
- **Do** use violet only as light: radial glows, halos, rims, focus rings, thin lines, and fills at or under 0.1 alpha.
- **Do** frame real product screenshots in the window frame with a Geist Mono URL bar.
- **Do** scale radius with container size, from 6px inset items to 30px panels, and keep every border 1px.
- **Do** use `cubic-bezier(0.16, 1, 0.3, 1)` for entrances and spatial motion, and remove all travel under reduced motion.
- **Do** keep text in ink (headings, controls) and ink-muted (prose), and tighten tracking as size grows.
- **Do** keep inline icons as 1.6px-stroke SVGs on a 24 grid with round caps, sized 14 to 18px; only third-party brand marks (GitHub, LinkedIn) are filled.

### Don't:
- **Don't** fill any surface, button or panel with solid violet.
- **Don't** introduce a second accent hue; green is reserved for the live-status dot.
- **Don't** add drop shadows to panels on hover; respond with the spotlight and a border step.
- **Don't** set prose, headings or labels in Geist Mono.
- **Don't** hide content until script runs; entrances opt in after mount.
- **Don't** add new grey hexes for borders or panels when a white-alpha step exists.
