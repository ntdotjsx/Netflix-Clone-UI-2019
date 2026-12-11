<script lang="ts">
  import Header from "#lib/components/Header.svelte";

  let { data } = $props();
  //   console.log(data.movie);
</script>

<Header image="/banner.jpg" />

<div class="relative pl-40 -mt-10 z-100">
  <h1 class="text-3xl mb-2 text-white kanit-regular">ฮิตที่ Netflix</h1>
  <div class="grid sm:grid-cols-5 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7 gap-2 *:aspect-2/3">
    {#each data.movie as movie}
      <div class="overflow-hidden cursor-pointer">
        <img src={movie.image} alt="" />
        {movie.name}
      </div>
    {/each}
  </div>
  <h1>Clone UI Netflix</h1>
</div>
