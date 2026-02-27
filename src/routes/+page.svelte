<!-- @component ***   routes/+page.svelte   *** -->

<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import type { MetMuseumHolding } from '$lib';

  let searchTerm = $state('');
  let objectIDs = $state<number[]>([]);
  let searchStatus = $state(false);

  async function search() {
    if (!searchTerm) return;
    const url = `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${searchTerm}`;
    const response = await fetch(url);
    const data = await response.json();
    objectIDs = data.objectIDs?.slice(0, 10) ?? [];
    searchStatus = true;
  }

  async function getObjectData(id: number): Promise<MetMuseumHolding> {
    const response = await fetch(
      `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
    );
    return await response.json();
  }
</script>

<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Metropolitan_Museum_of_Art_%28The_Met%29_-_Central_Park%2C_NYC.jpg/1280px-Metropolitan_Museum_of_Art_%28The_Met%29_-_Central_Park%2C_NYC.jpg"
  alt="The Met" class="w-full max-h-64 object-cover mb-6" />

<h2 class="text-2xl font-bold mb-2">Welcome to the Met Inventory Info Website</h2>
<p class="mb-2">This website displays information on two artworks at the Metropolitan Museum of Art:</p>
<ol class="list-decimal list-inside mb-4">
  <li>Wheat Field with Cypresses by Vincent van Gogh</li>
  <li>Washington Crossing the Delaware by Emanuel Leutze</li>
</ol>
<p class="mb-6">You can learn about the artist, medium, dimensions, and location of the artworks, and check out more information about them on the official Met website. Enjoy the exploration!</p>

<div class="flex gap-2 mb-4">
  <Input bind:value={searchTerm} placeholder="Search for artworks by keyword (limit 10) ..." class="max-w-sm" />
  <Button onclick={search}>Search</Button>
</div>

{#if searchStatus && objectIDs.length === 0}
  <p class="text-gray-500">No results found. Try searching for "sunflower" or "monet".</p>
{/if}

{#each objectIDs as id}
  {#await getObjectData(id)}
    <p>Loading...</p>
  {:then objectData}
    <div>
      <a href={`/${id}`} class="text-blue-600 underline">{objectData.title || id}</a>
    </div>
  {:catch error}
    <p>Error loading item.</p>
  {/await}
{/each}