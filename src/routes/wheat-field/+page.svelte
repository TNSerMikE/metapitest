<!-- @component ***   wheat-field/+page.svelte   *** -->

<script lang="ts">
  import type { MetMuseumHolding } from '$lib';
  let { data }: { data: MetMuseumHolding } = $props();
</script>

<h2 class="text-2xl font-bold mb-4">{data.title}</h2>
<p>Medium: {data.medium}</p>
<p>Dimensions: {data.dimensions}</p>
<p>Artist Name: {data.artistDisplayName}</p>
<p>Artist Bio: {data.artistDisplayBio}</p>
<p>Department: {data.department}</p>
<p>Repository: {data.repository}</p>

{#if data.isPublicDomain}
  <p class="mt-2">
    Public Domain
    <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank">
      <img src="https://licensebuttons.net/p/zero/1.0/88x31.png" alt="Public Domain badge" class="inline" />
    </a>
  </p>
{/if}

{#if data.primaryImage}
  <img src={data.primaryImage} alt={data.title} class="mt-4 max-w-lg mx-auto block" />
{/if}

<p class="mt-4">
  <a href={data.objectURL} target="_blank" class="text-blue-600 underline">View on The Met's website</a>
</p>