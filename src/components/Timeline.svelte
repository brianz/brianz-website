<script lang="ts">
  import { onMount } from 'svelte';
  import type { Lane, TimelineColumn } from '../data/site';

  interface Props {
    title: string;
    columns: TimelineColumn[];
    lanes: { id: Lane; label: string }[];
  }

  let { title, columns, lanes }: Props = $props();

  let roll: HTMLDivElement | undefined = $state();
  // An inline script in the page moves the roll to its newest end before first
  // paint, and scroll snapping lands it on a whole column.
  let atStart = $state(false);
  let atEnd = $state(true);
  let enhanced = $state(false);

  const laneLabel = (id: Lane) => lanes.find((l) => l.id === id)?.label ?? id;
  const tilt = (col: number, i: number) => (((col * 7 + i * 5) % 9) - 4) * 0.55;

  function update() {
    if (!roll) return;
    const last = roll.querySelector('.col:last-child');
    atStart = roll.scrollLeft < 8;
    atEnd = last ? last.getBoundingClientRect().right <= roll.getBoundingClientRect().right + 4 : true;
  }

  function nudge(dir: number) {
    roll?.scrollBy({ left: dir * roll.clientWidth * 0.7, behavior: 'smooth' });
  }

  function jump() {
    if (!roll) return;
    // The page script pads the roll so its end is a whole-column position.
    roll.scrollTo({ left: atEnd ? 0 : roll.scrollWidth, behavior: 'smooth' });
  }

  // Drag the paper sideways with a mouse; touch and trackpads scroll natively.
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startLeft = 0;

  function down(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !roll) return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    startLeft = roll.scrollLeft;
  }

  function move(e: PointerEvent) {
    if (!dragging || !roll) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) {
      moved = true;
      roll.classList.add('grabbing');
    }
    roll.scrollLeft = startLeft - dx;
  }

  function up() {
    dragging = false;
    roll?.classList.remove('grabbing');
  }

  function click(e: MouseEvent) {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }
  }

  onMount(() => {
    enhanced = true;
    update();
  });
</script>

<div class="timeline" class:enhanced>
  <div class="head">
  <h2 id="timeline-title">{title}</h2>
  <div class="controls" aria-hidden={!enhanced}>
    <button type="button" class="cmd-link" onclick={() => nudge(-1)} disabled={atStart} tabindex={enhanced ? 0 : -1}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4" /><path d="m10 6-6 6 6 6" /></svg>
      Earlier
    </button>
    <button type="button" class="cmd-link" onclick={() => nudge(1)} disabled={atEnd} tabindex={enhanced ? 0 : -1}>
      Later
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16" /><path d="m14 6 6 6-6 6" /></svg>
    </button>
    <button type="button" class="cmd-link now" onclick={jump} tabindex={enhanced ? 0 : -1}>{atEnd ? 'Back to 2001' : 'Jump to now'}</button>
  </div>
  </div>

  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    class="roll"
    data-roll
    bind:this={roll}
    onscroll={update}
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointerleave={up}
    onclickcapture={click}
    tabindex="0"
    role="region"
    aria-label="Timeline, 2001 to now. Scroll sideways to move through time."
  >
    <ol class="board">
      <li class="lane-labels" aria-hidden="true">
        <span class="year-spacer"></span>
        {#each lanes as lane (lane.id)}
          <span class="lane-label">{lane.label}</span>
        {/each}
      </li>
      {#each columns as column, c (column.year)}
        <li class="col" class:pivot={!!column.pivot}>
          {#if column.pivot}
            <span class="pivot-tape" aria-hidden="true"><span>{column.pivot}</span></span>
          {/if}
          <h3 class="year">{column.year}</h3>
          {#each lanes as lane (lane.id)}
            {@const events = column.events.filter((e) => e.lane === lane.id)}
            <ul class="cell" class:empty={events.length === 0} aria-label={events.length ? `${lane.label}, ${column.year}` : undefined}>
              {#each events as event, i (event.text)}
                <li class="sticky sticky--event event" style:--tilt="{tilt(c, i)}deg">
                  <span class="text">{event.text}</span>
                  <span class="detail"><span class="lane-tag">{`${laneLabel(event.lane)} · `}</span>{event.detail ?? ''}</span>
                  {#if event.links?.length}
                    <span class="links">
                      {#each event.links as link (link.href)}
                        <a class="go" href={link.href} rel="noopener" draggable="false">
                          {#if link.kind === 'watch'}
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
                            {#if link.label !== 'Watch'}<span class="visually-hidden">Watch </span>{/if}
                          {:else}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6" /><path d="M20 4 11 13" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
                          {/if}
                          {link.label}<span class="visually-hidden">{` (${event.text}, ${column.year})`}</span>
                        </a>
                      {/each}
                    </span>
                  {/if}
                </li>
              {/each}
            </ul>
          {/each}
        </li>
      {/each}
    </ol>
  </div>
</div>

<style>
  .timeline {
    position: relative;
  }

  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3) var(--space-6);
    margin-bottom: var(--space-2);
  }

  .head h2 {
    font-size: var(--step-2);
  }

  .controls {
    display: none;
    gap: var(--space-3);
    flex: 1;
  }

  .enhanced .controls {
    display: flex;
    flex-wrap: wrap;
  }

  .controls button {
    border: 0;
    color: var(--ink);
    font-size: var(--step--1);
  }

  .controls button:disabled {
    opacity: 0.4;
    cursor: default;
    translate: 0 0;
    box-shadow: none;
  }

  .controls .now {
    margin-left: auto;
  }

  .roll {
    overflow-x: auto;
    overscroll-behavior-x: contain;
    padding: var(--space-4) var(--space-2) var(--space-6);
    margin-inline: calc(var(--gutter) * -1);
    padding-inline: var(--gutter);
    scrollbar-width: thin;
    scrollbar-color: var(--ink-soft) transparent;
    cursor: grab;
    /* every resting position starts on a whole column, clear of the lane labels */
    scroll-snap-type: x mandatory;
    scroll-padding-left: 3.6rem;
  }

  .roll:global(.grabbing) {
    cursor: grabbing;
    user-select: none;
    scroll-snap-type: none;
  }

  .roll:focus-visible {
    outline-offset: -3px;
  }

  .board {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: auto repeat(3, auto);
    grid-auto-columns: max-content;
    column-gap: var(--space-5);
    position: relative;
    width: max-content;
  }

  /* the timeline arrow under the years */
  .board::before {
    content: '';
    position: absolute;
    left: 0;
    right: -1.5rem;
    top: 2.6rem;
    height: 4px;
    background: var(--ink);
    border-radius: 2px;
  }

  .board::after {
    content: '';
    position: absolute;
    right: -2.4rem;
    top: calc(2.6rem - 11px);
    border: 13px solid transparent;
    border-left: 22px solid var(--ink);
  }

  .col {
    scroll-snap-align: start;
  }

  .lane-labels,
  .col {
    display: grid;
    grid-row: 1 / span 4;
    grid-template-rows: subgrid;
    position: relative;
  }

  .lane-labels {
    position: sticky;
    left: calc(var(--gutter) * -1);
    z-index: 3;
    width: 3.2rem;
    background: linear-gradient(to right, var(--paper) 70%, transparent);
    margin-left: calc(var(--gutter) * -1);
  }

  .lane-label {
    writing-mode: vertical-rl;
    rotate: 180deg;
    justify-self: center;
    align-self: center;
    font-family: var(--font-marker);
    font-weight: 650;
    font-size: var(--step--1);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }

  .year {
    font-size: var(--step-1);
    font-weight: 700;
    padding-bottom: var(--space-5);
    line-height: 1;
  }

  .cell {
    list-style: none;
    margin: 0;
    padding: var(--space-4) 0;
    display: flex;
    gap: var(--space-3);
    min-height: 10.25rem;
    border-bottom: 2px dashed var(--rule);
    align-items: flex-start;
  }

  .event {
    width: 10.5rem;
    min-height: 8.5rem;
    display: grid;
    align-content: start;
    gap: var(--space-2);
    padding: 0.8rem 0.85rem 1rem;
  }

  .event .text {
    font-size: 1.12rem;
    font-weight: 650;
    line-height: 1.12;
  }

  .event .detail {
    font-family: var(--font-body);
    font-weight: 400;
    font-size: 0.82rem;
    line-height: 1.35;
    color: var(--ink-on-orange);
  }

  .lane-tag {
    display: none;
  }

  /* links on an event card are small blue command tabs: blue means act */
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: 0.2rem;
  }

  .go {
    display: inline-flex;
    align-items: center;
    gap: 0.3em;
    background: var(--command);
    color: var(--ink);
    font-family: var(--font-marker);
    font-weight: 650;
    font-size: 0.8rem;
    line-height: 1;
    min-height: 1.75rem; /* clears the 24px WCAG 2.2 target size */
    padding: 0.32rem 0.5rem 0.38rem 0.42rem;
    text-decoration: none;
    box-shadow: 0 1px 2px rgb(40 30 10 / 0.25);
    rotate: -1.5deg;
    transition: translate 200ms var(--ease-out), box-shadow 200ms var(--ease-out), rotate 200ms var(--ease-out);
  }

  .go:nth-child(even) {
    rotate: 1.2deg;
  }

  .go:hover {
    translate: 0 -2px;
    rotate: 0deg;
    box-shadow: var(--sticky-shadow);
  }

  .go svg {
    width: 0.85em;
    height: 0.85em;
    flex: none;
  }

  .pivot {
    padding-left: var(--space-6);
  }

  .pivot-tape {
    position: absolute;
    left: 0;
    top: -0.5rem;
    bottom: -0.25rem;
    width: 1.3rem;
    background: var(--tape);
    border-block: 1px dashed var(--tape-edge);
    box-shadow: 0 1px 2px rgb(40 30 10 / 0.15);
    rotate: 0.6deg;
    display: grid;
    place-items: center;
  }

  .pivot-tape span {
    writing-mode: vertical-rl;
    rotate: 180deg;
    font-family: var(--font-marker);
    font-size: 0.78rem;
    font-weight: 650;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  /* Phones: the roll turns vertical and time runs down the page. */
  @media (max-width: 760px) {
    .enhanced .controls {
      display: none;
    }
    .roll {
      overflow: visible;
      cursor: auto;
      margin-inline: 0;
      padding: 0;
      scroll-snap-type: none;
    }
    .board {
      display: block;
      width: auto;
      padding-left: 2.25rem;
    }
    .board::before {
      left: 0.55rem;
      right: auto;
      top: 0.5rem;
      bottom: 0;
      width: 4px;
      height: auto;
    }
    .board::after {
      left: calc(0.55rem - 11px);
      right: auto;
      top: auto;
      bottom: -1.5rem;
      border: 13px solid transparent;
      border-top: 20px solid var(--ink);
      border-left-color: transparent;
    }
    .lane-labels {
      display: none;
    }
    .col {
      display: grid;
      grid-row: auto;
      grid-template-rows: none;
      grid-auto-rows: auto;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-3);
      align-items: start;
      padding: 0 0 var(--space-5);
    }
    .year,
    .pivot-tape {
      grid-column: 1 / -1;
    }
    .col.pivot {
      padding-left: 0;
      padding-top: var(--space-6);
    }
    .pivot-tape {
      left: -2.6rem;
      right: 0;
      top: 0;
      bottom: auto;
      width: auto;
      height: 1.4rem;
      border-block: 0;
      border-inline: 1px dashed var(--tape-edge);
      rotate: -0.6deg;
    }
    .pivot-tape span {
      writing-mode: horizontal-tb;
      rotate: 0deg;
    }
    .year {
      padding: var(--space-3) 0 0;
    }
    .year::before {
      content: '';
      position: absolute;
      left: -2.05rem;
      margin-top: 0.3rem;
      width: 0.9rem;
      height: 0.9rem;
      border-radius: 50%;
      background: var(--ink);
    }
    .cell {
      display: contents;
    }
    .event {
      width: auto;
      min-height: 0;
      padding: 0.65rem 0.7rem 0.8rem;
      gap: 0.3rem;
    }
    .event .text {
      font-size: 1rem;
    }
    .event .detail {
      font-size: 0.78rem;
    }
    .lane-tag {
      display: inline;
      font-weight: 700;
    }
  }
</style>
