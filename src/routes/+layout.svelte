<!-- @component ***   routes/+layout.svelte   *** -->

<script lang="ts">
  import './layout.css';
  let { children } = $props();
</script>

<header class="bg-red-600 text-white p-4">
  <h1 class="text-2xl font-bold mb-2">The Met Inventory Pages</h1>
  <nav class="flex gap-6 font-semibold">
    <a href="/" class="hover:underline">Home</a>
    <a href="/wheat-field" class="hover:underline">Wheat Field with Cypresses</a>
    <a href="/washington" class="hover:underline">Washington Crossing the Delaware</a>
  </nav>
</header>

<main class="p-6">
  {@render children()}
</main>