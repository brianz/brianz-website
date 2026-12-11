<script lang="ts">
  import { onMount } from 'svelte';
  import { mailto, type Intent } from '../lib/contact';

  interface Props {
    label: string;
    actor: string;
    intent: Intent;
    tilt?: number;
    actorTilt?: number;
    index?: number;
    place?: boolean;
  }

  let { label, actor, intent, tilt = 0, actorTilt = -4, index = 0, place = false }: Props = $props();

  // Without JavaScript the command falls back to the contact section.
  let href = $state('#contact');

  onMount(() => {
    href = mailto(intent);
  });
</script>

<div class="pair">
  <span class="sticky sticky--actor actor" class:place style:--i={index + 1} style:--tilt="{actorTilt}deg">{actor}</span>
  <a class="sticky sticky--command command" class:place style:--i={index} style:--tilt="{tilt}deg" {href}>
    <span class="label">{label}</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 12h16" /><path d="m14 6 6 6-6 6" />
    </svg>
  </a>
</div>

<style>
  .pair {
    position: relative;
    padding-top: 2.6rem;
  }

  .actor {
    position: absolute;
    top: 0;
    left: -0.4rem;
    z-index: 2;
    padding: 0.45rem 0.7rem 0.55rem;
    font-size: var(--step--1);
    font-weight: 600;
    max-width: 82%;
  }

  .command {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--space-3);
    min-height: 9.5rem;
    padding: 2.1rem var(--space-5) var(--space-5);
    font-size: var(--step-2);
    font-weight: 700;
    line-height: 1.05;
  }

  .command svg {
    width: 1.6rem;
    height: 1.6rem;
    flex: none;
    transition: translate 260ms var(--ease-out);
  }

  .command:hover svg {
    translate: 4px 0;
  }

  @media (max-width: 640px) {
    .command {
      min-height: 7rem;
    }
  }
</style>
