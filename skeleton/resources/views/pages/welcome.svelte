<script lang="ts">
  let { appName, items, note }: { appName: string; items: string[]; note: string } = $props();
  let count = $state(0);
</script>

<svelte:head>
  <title>{appName}</title>
</svelte:head>

<h1>{appName}</h1>
<p>{note}</p>
<button onclick={() => count++}>Diklik {count} kali</button>
<ul>
  {#each items as item}
    <li>{item}</li>
  {/each}
</ul>
