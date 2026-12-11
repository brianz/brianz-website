---
name: brianz.bz
description: Brian Zambrano's personal site, laid out as a big-picture EventStorming wall in Brandolini's notation.
colors:
  wall: "#d6d0c4"
  wall-ink: "#3b372f"
  paper: "#f3f6f7"
  paper-edge: "#dde2e3"
  ink: "#1b1a17"
  ink-soft: "#46433b"
  ink-on-yellow: "#3d3a2a"
  ink-on-orange: "#3a2a14"
  ink-on-green: "#2f4a20"
  print-white: "#ffffff"
  event: "#ffa24c"
  command: "#7dc6f1"
  actor: "#fff27f"
  aggregate: "#ffe45c"
  policy: "#caa9f3"
  readmodel: "#a9e08c"
  hotspot: "#ff70a8"
  focus: "#0b5cad"
typography:
  display:
    fontFamily: "'Shantell Sans Variable', 'Comic Neue', 'Segoe Print', cursive"
    fontSize: "clamp(2.6rem, 1.9rem + 3.4vw, 5.1rem)"
    fontWeight: 760
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Shantell Sans Variable', 'Comic Neue', 'Segoe Print', cursive"
    fontSize: "clamp(1.9rem, 1.5rem + 1.8vw, 2.9rem)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "'Shantell Sans Variable', 'Comic Neue', 'Segoe Print', cursive"
    fontSize: "clamp(1.45rem, 1.25rem + 0.9vw, 1.95rem)"
    fontWeight: 700
    lineHeight: 1.05
  sticky:
    fontFamily: "'Shantell Sans Variable', 'Comic Neue', 'Segoe Print', cursive"
    fontSize: "clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)"
    fontWeight: 620
    lineHeight: 1.15
  body:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.1rem)"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "'Shantell Sans Variable', 'Comic Neue', 'Segoe Print', cursive"
    fontSize: "clamp(0.84rem, 0.8rem + 0.15vw, 0.92rem)"
    fontWeight: 600
    lineHeight: 1.25
  lane-label:
    fontFamily: "'Shantell Sans Variable', 'Comic Neue', 'Segoe Print', cursive"
    fontSize: "clamp(0.84rem, 0.8rem + 0.15vw, 0.92rem)"
    fontWeight: 650
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  focus: "2px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "3rem"
  "8": "4.5rem"
  "9": "7rem"
  gutter: "clamp(16px, 4vw, 56px)"
components:
  sticky-event:
    backgroundColor: "{colors.event}"
    textColor: "{colors.ink}"
    typography: "{typography.sticky}"
    rounded: "{rounded.none}"
    padding: "1rem 1rem 1.5rem"
  sticky-aggregate:
    backgroundColor: "{colors.aggregate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1.5rem, 2.6vw, 2.4rem)"
  sticky-policy:
    backgroundColor: "{colors.policy}"
    textColor: "{colors.ink}"
    typography: "{typography.sticky}"
    rounded: "{rounded.none}"
    padding: "1.5rem 1.5rem 2rem"
  sticky-readmodel:
    backgroundColor: "{colors.readmodel}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "1rem 1.5rem 1.5rem"
  sticky-hotspot:
    backgroundColor: "{colors.hotspot}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.75rem 0.9rem"
  sticky-actor:
    backgroundColor: "{colors.actor}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.7rem 0.55rem"
  command-sticky:
    backgroundColor: "{colors.command}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "2.1rem 1.5rem 1.5rem"
    height: "9.5rem"
  cmd-link:
    backgroundColor: "{colors.command}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.55em 0.9em 0.6em"
  print:
    backgroundColor: "{colors.print-white}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.none}"
    padding: "10px 10px 12px"
  nav:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.wall-ink}"
    padding: "1rem clamp(16px, 4vw, 56px)"
  list-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "1rem 0.5rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.9rem"
---

# Design System: brianz.bz

## Overview

**Creative North Star: "The EventStorming Wall"**

The site is Brian's own workshop ritual made into a page: a cool white plotter-paper roll hung on a warm grey plaster wall, covered in square sticky notes written in marker. The notation is Brandolini's, and it is used literally. Orange events record what happened, blue commands are what a visitor can do, yellow actors and aggregates name who and what, lilac policies say how he thinks, green read models are proof you can check, and pink hotspots mark the hard problems. A legend on the wall teaches the key once; from then on colour carries meaning, not mood.

Density is workshop-wall density: generous paper margins between sections (7rem above, 4.5rem below), clusters of stickies packed close inside a flow. Everything physical behaves physically. Notes sit at small rotations, cast warm soft shadows, lift a few pixels when touched, and settle once onto the wall on load. Photos are printed on white stock and held with masking tape. Running prose stays in a clear, highly legible sans so the hand-lettering never costs reading.

The system is light-only (`color-scheme: light`): it is a lit room, not a theme.

**Key Characteristics:**
- Colour means notation role; there are no decorative accents.
- Two hands: marker lettering for anything written on a note or the paper, Atkinson Hyperlegible for prose.
- Square, slightly rotated sticky notes with a warm, soft lift shadow; no rounded cards.
- Paper materials throughout: plaster-noise wall, paper-noise roll with a torn top edge, masking tape, white-bordered prints, dashed marker rules.
- Motion is physical and finite: place once, lift on hover, never loop.

## Colors

A muted room (warm grey wall, cool white paper, near-black marker) carrying seven saturated notation colours that appear only as whole sticky surfaces.

### Primary
- **Command Blue** (command): the action colour. Every primary action is a command sticky; secondary actions (`cmd-link`), the Play button on the talk player and Watch tags all use it. If it is blue, it can be clicked.

### Secondary
- **Event Orange** (event): domain events. The timeline, product "emits" lists and practice outcomes are all orange notes; the talk-code tabs and the active talk row tint (16% alpha) borrow it because talks are events.
- **Aggregate Yellow** (aggregate): the owning thing. The hero name block and each product block are large aggregate notes.
- **Actor Yellow** (actor): the paler yellow for who. Small actor notes attach to command stickies to name the audience; it is also the text selection colour.

### Tertiary
- **Policy Lilac** (policy): how Brian reacts to a problem, one per practice flow.
- **Read-Model Green** (readmodel): proof. "Check the work" link lists, the book note, and the 22% hover wash on writing rows.
- **Hotspot Pink** (hotspot): hard problems and stated refusals ("Not taking on hands-on contract coding").

### Neutral
- **Plaster Wall** (wall): page background behind the paper, overlaid with a 7% fractal-noise plaster texture. The nav sits on it.
- **Wall Ink** (wall-ink): nav link colour on the wall.
- **Plotter Paper** (paper): the roll that carries the whole page, with a 5% noise texture and a torn top edge.
- **Paper Edge** (paper-edge): the 1px hairline around the roll.
- **Marker Ink** (ink): all primary text, the timeline arrow, 2px solid list tops, outline buttons.
- **Faded Ink** (ink-soft): lede paragraphs, captions (including the talk code on the player caption), meta lines, legend, lane labels, "to come" placeholder text. Used on the paper and on white prints only, never on a coloured note.
- **Olive Ink** (ink-on-yellow): secondary text on yellow notes: the hero proof line, product role lines on aggregate notes.
- **Umber Ink** (ink-on-orange): secondary text on orange notes: the detail line under every timeline event.
- **Moss Ink** (ink-on-green): secondary text on green read-model notes, such as the note on the book.
- **Print White** (print-white): the stock of taped photos and the talk player.
- **Rule** (`rgb(27 26 23 / 0.16)`): 2px dashed section dividers and swimlane separators; 1px solid between list rows.
- **Focus Blue** (focus): the 3px focus outline only.

### Named Rules
**The Notation Rule.** Colour means role, never decoration. A notation colour appears only as the full surface of a note of that kind (or a direct derivative: a talk tab, a hover wash). Never as text colour, border accent, gradient, or icon tint.

**The Blue Means Act Rule.** Command blue is reserved for things the visitor can do, and every primary action is blue. A non-interactive blue note is a bug.

**The Tinted Ink Rule.** Secondary text on a coloured note uses the ink token for that note's hue (Olive Ink on yellow, Umber Ink on orange, Moss Ink on green), never Faded Ink, which greys out on saturated paper, and never a hard-coded literal. A new note colour that carries secondary text gets its own `ink-on-*` token.

## Typography

**Display Font:** Shantell Sans Variable (with Comic Neue, Segoe Print, cursive)
**Body Font:** Atkinson Hyperlegible Next Variable (with system-ui, sans-serif)

**Character:** A confident felt-tip hand for everything written on the wall, paired with a sans built for legibility for everything meant to be read at length. Shantell runs heavy (560 to 760) so marker lettering reads as marker, not as a novelty face.

### Hierarchy
- **Display** (760, step 4: 2.6rem to 5.1rem, 0.95): the name on the hero aggregate note only.
- **Headline** (650, step 3: 1.9rem to 2.9rem, 1.05): section headings written on the paper; also product names on aggregate notes (760).
- **Title** (650 to 720, step 2: 1.45rem to 1.95rem, 1.05 to 1.18): command sticky labels (700), the hero thesis (560), the timeline heading, practice titles, the book title.
- **Sticky** (560 to 650, step 1 down to ~1rem, 1.1 to 1.2): text written on event, policy and hotspot notes. Smaller notes step down, never below step −1.
- **Body** (Atkinson 400, step 0: 1rem to 1.1rem, 1.55): running prose, max 52 to 62ch. Prose that sits on a note (hero proof, product summary, read-model links, event detail) stays in Atkinson.
- **Lede** (Atkinson 400, step 1, 1.45, Faded Ink): the paragraph under a section headline, max 62ch.
- **Label** (Shantell 600 to 700, step −1: 0.84rem to 0.92rem): actor notes, legend, captions, cmd-link text, talk codes.

### Named Rules
**The Two Hands Rule.** If it is written on a note or on the paper as a heading or label, it is in marker. If it is a sentence meant to be read, it is in Atkinson, even when it sits on a sticky.

**The Swimlane Caps Rule.** Uppercase tracked text (0.05 to 0.06em) exists only where a workshop wall would have it: vertical swimlane labels and writing on pivot tape. Never as a label above a heading.

## Layout

The page is one paper roll (max 1520px, inset from the viewport by `clamp(0px, 2.2vw, 36px)` each side so the wall shows, with a torn top edge) under a nav strip that sits directly on the wall. The roll clips horizontal overflow (`overflow-x: clip`), so tilted notes and prints never hang past its edge or cause a sideways page scroll. Inside, content pads by the fluid gutter (16px to 56px). Sections are separated by a 2px dashed marker rule and padded 7rem top, 4.5rem bottom; each opens with a headline plus lede block capped at 62ch.

Composition is asymmetric fractional grids per flow, never a uniform card grid: hero 6.2 / 3.3 / 3 (aggregate, commands, print and hotspots), practice flows 3.6 / 4.6 / 3.6 (policy, prose and proof, outcomes), products 6 / 6 alternating sides, talks 4.4 / 7.6, writing 4 / 8. Column gaps use fluid `clamp()` values around 1.5rem to 4.5rem; flows stack 7rem apart.

The timeline is the signature layout: a horizontally scrolling roll with a 4px ink arrow, three swimlanes (Career, Built, Speaking) on a subgrid, sticky vertical lane labels, and pivot years marked by a vertical strip of masking tape. It scrolls left to right in time and snaps to whole year columns (`scroll-snap-type: x mandatory`, each column snaps at its start, with 3.6rem scroll padding so a column never lands under the sticky lane labels). An inline script opens it on the newest end before first paint, padding the board just enough that the newest end is also a whole-column position. On desktop the paper can be dragged with a mouse (snapping is suspended mid-drag) and Earlier / Later / Jump cmd-link controls appear once enhanced.

Breakpoints: 1080px (three-column grids drop to two, aggregates span), 900px (nav wraps, two-column flows stack), 760px (timeline turns vertical: the arrow runs down the left with ink year dots, each year's events sit in a two-up grid, and the lane folds into the start of the event's detail line in sentence case, "Career · ...", never as an uppercase kicker; snapping and controls are off), 640px (single column; hero display size fixes at 2.35rem).

Spacing follows a 9-step scale from 0.25rem to 7rem; note interiors pad 1rem sides with a deeper 1.5rem bottom so text sits high like handwriting near the adhesive strip.

## Elevation & Depth

Depth is physical, not interface layering. Only real objects cast shadows: the paper roll on the wall, notes on the paper, prints, tape. Every shadow is a warm brown (`rgb(40 30 10)`), soft and cast downward; there are no hard offset shadows and no coloured glows. A sticky also carries a subtle inner gradient: darker at the top adhesive strip and the curling bottom edge.

### Shadow Vocabulary
- **Sticky rest** (`0 1px 1px rgb(40 30 10 / 0.1), 0 8px 14px -6px rgb(40 30 10 / 0.32)`): every note, print and cmd-link at rest.
- **Sticky lift** (`0 2px 2px rgb(40 30 10 / 0.08), 0 18px 26px -10px rgb(40 30 10 / 0.38)`): hover on interactive notes, the start frame of the place animation, the Play button.
- **Paper roll** (`0 0 0 1px paper-edge, 0 2px 3px rgb(40 30 10 / 0.12), 0 24px 40px -24px rgb(40 30 10 / 0.42)`): the page sheet on the wall.
- **Pressed small** (`0 1px 2px rgb(40 30 10 / 0.25)`): tiny paper bits pressed flat: legend swatches, talk tabs, Watch tags.
- **Tape** (`0 1px 2px rgb(40 30 10 / 0.12)`): masking tape strips.

### Named Rules
**The Paper Physics Rule.** A shadow means an object sitting on a surface. Shadows are warm, soft and downward; they deepen only when an object is lifted (hover, placement) and return when it is pressed.

## Shapes

Square paper. Notes, prints, tape, buttons and the player have no corner radius at all; the only rounding is the 2px focus ring, the 2px-capped timeline arrow line and the circular year dots on the phone timeline. Form comes from rotation instead: every note carries a small tilt (roughly −5deg to +3.5deg, varied per item so no two neighbours match), and prints tilt −3deg to +2.4deg. Edges are material: the paper roll's top is a torn mask, tape strips have dashed ends, dividers are dashed marker lines, and "to come" placeholders are unfilled 2px dashed outlines (`rgb(27 26 23 / 0.35)`) where a note will go, reading "<what it will be> (to come)" in marker Faded Ink, with no label above.

### Named Rules
**The Square Note Rule.** Paper objects are square-cornered and tilted, never rounded and straight.

## Components

### Sticky Note (all kinds)
The base unit. A square note in one notation colour, marker text in Marker Ink, rest shadow, per-item tilt, top-and-bottom shading gradient. Kind is set by the notation modifier; the colour comes from the token, nothing else changes. Non-interactive notes never respond to hover.

### Command Sticky (signature)
- **Shape:** a tall blue note (min 9.5rem, 7rem on phones), label at bottom-left in Title marker 700, a 1.6rem stroked arrow at bottom-right.
- **Pairing:** always paired with a small yellow actor note overlapping its top-left corner, tilted the opposite way, naming who the action is for.
- **Hover / Focus:** lifts 3px, tilt eases to 40% of rest, shadow deepens to lift; the arrow slides 4px right. Active presses flat. 260ms ease-out. Focus is the global 3px blue outline.
- **Fallback:** without script the link points to the contact section.

### Cmd-link (secondary action)
Small blue note-chip: Shantell 600 at label size, 0.45em gap to a 1em stroked icon, rest shadow. Hover lifts 2px with the lift shadow (220ms). Used for nav "Get in touch", "Visit" product links and timeline controls; disabled controls drop to 40% opacity and lose their shadow.

### Prints (photos)
White stock, 10px border (12px bottom), rest shadow, rotated, held by one or two strips of translucent masking tape (92 x 26px, dashed ends) at the top edge. Captions in marker label size, Faded Ink. The talk player is a larger print (12px border) containing a dark 16:9 screen with a blue Play note in the corner.

### Navigation
Sits on the wall above the paper: wordmark in marker 760, section links in marker 600 Wall Ink with a 2px underline that draws in from the left on hover (260ms), and a cmd-link at the end. Below 900px the links wrap to a full-width, horizontally scrolling row.

### List Rows (talks, writing)
A 2px solid ink top rule, rows separated by 1px rule lines, padded 0.75 to 1rem. Bold Atkinson title over a Faded Ink meta line. Hover or active state is a translucent wash of the relevant notation colour (event orange 16% for talks, read-model green 22% for writing). Talk rows lead with a small tilted orange code tab and end with a blue Watch tag.

### Outline Button
Used for low-emphasis utility actions (Show my email address, Copy): transparent, 2px solid ink border (1px rule for Copy), square, marker 650. Hover adds a 6% ink wash.

### Legend
The notation key on the wall below the hero: small square swatches with the pressed-small shadow beside marker labels in Faded Ink.

### Motion
Notes "place" once on load: start lifted 10px, scaled 1.03 with the lift shadow, settle over 700ms ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), staggered 70ms per note, always visible at rest. Reduced motion collapses all animation and transition to near-zero and disables smooth scroll.

## Do's and Don'ts

### Do:
- **Do** pick a note's colour by its notation role: event for what happened, command for an action, actor for who, aggregate for the owning thing, policy for a stance, read model for proof, hotspot for a hard problem or refusal.
- **Do** give every note its own small tilt (within about ±5deg) and the rest shadow; vary tilts so neighbours differ.
- **Do** pair every primary command sticky with an actor note naming who it is for.
- **Do** set headings, note text and labels in Shantell Sans and every sentence of prose in Atkinson Hyperlegible, even on a note.
- **Do** tint secondary text on a coloured note toward that note's hue.
- **Do** mount photos as white-bordered prints with masking tape.
- **Do** show unknown content as a dashed empty note reading "<what it will be> (to come)" rather than inventing it.

### Don't:
- **Don't** use a notation colour as a text colour, border accent, gradient or decorative spot; colour covers whole notes only.
- **Don't** make anything blue that is not an action, or present a primary action in any colour but blue.
- **Don't** round the corners of notes, prints, tape or buttons, or set them perfectly straight.
- **Don't** use hard offset shadows, coloured glows or cool grey shadows; shadows are warm, soft and downward.
- **Don't** lay content out as a uniform grid of identical cards; arrange notes as a flow by role.
- **Don't** put uppercase tracked labels above headings; caps belong only on swimlane labels and tape.
- **Don't** loop or re-trigger the placement animation, or animate notes that are not interactive on hover.
- **Don't** introduce a dark theme; the wall is a lit room.
