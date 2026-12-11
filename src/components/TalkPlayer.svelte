<script lang="ts">
  import { tick } from 'svelte';

  interface TalkItem {
    code: string;
    title: string;
    venue: string;
    date: string;
    youtube?: string;
    with?: string;
    note?: string;
    thumb?: string;
  }

  interface Props {
    talks: TalkItem[];
    featured?: string;
  }

  let { talks, featured }: Props = $props();

  const firstPlayable = () => {
    const f = talks.findIndex((t) => t.youtube && t.youtube === featured);
    return f >= 0 ? f : talks.findIndex((t) => t.youtube);
  };

  let selected = $state(firstPlayable());
  let playing = $state(false);
  let player: HTMLElement | undefined = $state();

  const current = $derived(talks[selected]);
  const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

  async function play(i: number, e?: MouseEvent) {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey)) return; // let new-tab clicks through
    e?.preventDefault();
    selected = i;
    playing = true;
    await tick();
    const r = player?.getBoundingClientRect();
    if (r && (r.top < 0 || r.bottom > window.innerHeight)) {
      player?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
</script>

<div class="talks">
  <figure class="player" bind:this={player}>
    <div class="screen">
      {#if playing && current.youtube}
        <iframe
          src="https://www.youtube-nocookie.com/embed/{current.youtube}?autoplay=1&rel=0"
          title="{current.title} ({current.venue} {current.date})"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowfullscreen
          loading="lazy"
        ></iframe>
      {:else if current.youtube}
        <a class="poster" href={watchUrl(current.youtube)} onclick={(e) => play(selected, e)}>
          {#if current.thumb}<img src={current.thumb} alt="" width="960" height="540" />{/if}
          <span class="play">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            Play talk<span class="visually-hidden">: {current.title}</span>
          </span>
        </a>
      {/if}
    </div>
    <figcaption>
      <span class="code">{current.code}</span>
      <span class="title">{current.title}</span>
      <span class="meta">{current.venue} · {current.date}{current.with ? ` · with ${current.with}` : ''}</span>
    </figcaption>
  </figure>

  <ol class="list">
    {#each talks as talk, i (talk.code + talk.title)}
      <li class:active={i === selected}>
        <span class="tab">{talk.code}</span>
        <span class="info">
          <span class="t">{talk.title}</span>
          <span class="m">{talk.venue} · {talk.date}{talk.with ? ` · with ${talk.with}` : ''}</span>
        </span>
        {#if talk.youtube}
          <a
            class="watch"
            href={watchUrl(talk.youtube)}
            onclick={(e) => play(i, e)}
            aria-current={i === selected ? 'true' : undefined}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            Watch<span class="visually-hidden">: {talk.title}</span>
          </a>
        {:else}
          <span class="note">{talk.note ?? 'Not recorded'}</span>
        {/if}
      </li>
    {/each}
  </ol>
</div>

<style>
  .talks {
    display: grid;
    gap: var(--space-6);
  }

  .player {
    margin: 0;
    background: #fff;
    padding: 12px 12px 16px;
    box-shadow: var(--sticky-shadow);
    rotate: -0.4deg;
  }

  .screen {
    aspect-ratio: 16 / 9;
    background: #1b1a17;
    position: relative;
    overflow: hidden;
  }

  .screen iframe,
  .poster,
  .poster img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }

  .poster img {
    object-fit: cover;
    transition: scale 600ms var(--ease-out), filter 600ms var(--ease-out);
  }

  .poster:hover img {
    scale: 1.02;
    filter: brightness(0.92);
  }

  .play {
    position: absolute;
    right: 1rem;
    bottom: 1rem;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.7rem 1.1rem 0.75rem 0.9rem;
    background: var(--command);
    color: var(--ink);
    font-family: var(--font-marker);
    font-weight: 700;
    font-size: var(--step-1);
    box-shadow: var(--sticky-shadow-lift);
    rotate: -2deg;
    transition: rotate 300ms var(--ease-out), scale 300ms var(--ease-out);
  }

  .poster:hover .play {
    rotate: 0deg;
    scale: 1.05;
  }

  .play svg {
    width: 1.5rem;
    height: 1.5rem;
  }

  @media (max-width: 640px) {
    .play {
      right: 0.6rem;
      bottom: 0.6rem;
      padding: 0.45rem 0.8rem 0.5rem 0.65rem;
      font-size: var(--step-0);
    }
    .play svg {
      width: 1.1rem;
      height: 1.1rem;
    }
  }

  figcaption {
    display: grid;
    gap: 0.2rem;
    padding: var(--space-3) var(--space-2) 0;
  }

  figcaption .code {
    font-family: var(--font-marker);
    font-weight: 700;
    font-size: var(--step--1);
    color: var(--ink-soft);
  }

  figcaption .title {
    font-family: var(--font-marker);
    font-weight: 650;
    font-size: var(--step-1);
    line-height: 1.15;
  }

  figcaption .meta {
    font-size: var(--step--1);
    color: var(--ink-soft);
  }

  .list {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 2px solid var(--ink);
  }

  .list li {
    display: grid;
    grid-template-columns: 5.5rem minmax(0, 1fr) auto;
    gap: var(--space-4);
    align-items: center;
    padding: var(--space-3) var(--space-2);
    border-bottom: 1px solid var(--rule);
    transition: background-color 200ms var(--ease-out);
  }

  .list li.active {
    background: rgb(255 162 76 / 0.16);
  }

  .tab {
    justify-self: start;
    background: var(--event);
    font-family: var(--font-marker);
    font-weight: 700;
    font-size: 0.85rem;
    padding: 0.2rem 0.5rem 0.3rem;
    box-shadow: 0 1px 2px rgb(40 30 10 / 0.25);
    rotate: -2deg;
    font-variant-numeric: tabular-nums;
  }

  .info {
    display: grid;
    gap: 0.1rem;
  }

  .t {
    font-weight: 700;
    line-height: 1.3;
  }

  .m {
    font-size: var(--step--1);
    color: var(--ink-soft);
  }

  .watch {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    background: var(--command);
    font-family: var(--font-marker);
    font-weight: 650;
    font-size: 0.95rem;
    padding: 0.4rem 0.75rem 0.45rem;
    text-decoration: none;
    box-shadow: 0 1px 2px rgb(40 30 10 / 0.25);
    transition: translate 200ms var(--ease-out), box-shadow 200ms var(--ease-out);
  }

  .watch:hover {
    translate: 0 -2px;
    box-shadow: var(--sticky-shadow);
  }

  .watch svg {
    width: 0.95em;
    height: 0.95em;
  }

  .note {
    font-family: var(--font-marker);
    font-size: 0.85rem;
    color: var(--ink-soft);
    text-align: right;
  }

  @media (max-width: 640px) {
    .list li {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--space-2) var(--space-3);
    }
    .tab {
      grid-column: 1 / -1;
    }
    .note {
      max-width: 7rem;
    }
  }
</style>
