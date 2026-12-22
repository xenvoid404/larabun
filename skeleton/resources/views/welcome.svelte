<script lang="ts">
  let { appName, items, note }: { appName: string; items: string[]; note: string } = $props();
</script>

<svelte:head>
  <title>{appName}</title>
</svelte:head>

<h1>{appName}</h1>
<p>{note}</p>
<ul>
  {#each items as item}
    <li>{item}</li>
  {/each}
</ul>
