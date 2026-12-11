<script lang="ts">
  import { emailAddress } from '../lib/contact';

  let address = $state<string | null>(null);
  let copied = $state(false);

  function reveal() {
    address = emailAddress();
  }

  async function copy() {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {
      copied = false;
    }
  }
</script>

<div class="reveal" aria-live="polite">
  {#if address}
    <a class="addr" href="mailto:{address}">{address}</a>
    <button type="button" class="copy" onclick={copy}>{copied ? 'Copied' : 'Copy'}</button>
  {:else}
    <button type="button" class="show" onclick={reveal}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></svg>
      Show my email address
    </button>
  {/if}
</div>

<style>
  .reveal {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
    min-height: 2.75rem;
  }

  button {
    font: inherit;
    color: var(--ink);
    cursor: pointer;
  }

  .show {
    display: inline-flex;
    align-items: center;
    gap: 0.5em;
    background: transparent;
    border: 2px solid var(--ink);
    padding: 0.5rem 0.9rem;
    font-family: var(--font-marker);
    font-weight: 650;
    transition: background-color 200ms var(--ease-out);
  }

  .show:hover {
    background: rgb(27 26 23 / 0.06);
  }

  .show svg {
    width: 1.1em;
    height: 1.1em;
  }

  .addr {
    font-family: var(--font-marker);
    font-weight: 650;
    font-size: var(--step-1);
  }

  .copy {
    background: transparent;
    border: 1px solid var(--rule);
    padding: 0.3rem 0.7rem;
    font-size: var(--step--1);
  }

  .copy:hover {
    border-color: var(--ink);
  }
</style>
