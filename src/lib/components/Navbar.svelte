<script lang="ts">
  import Navlink from "./Navlink.svelte";

  const PORTAL = [
    {
      name: "Home",
      icon: "lni lni-home-2",
      link: "/",
    },
    {
      name: "Calendar",
      icon: "lni lni-calendar-days",
      link: "/calendar",
    },
    {
      name: "Monitor",
      icon: "lni lni-monitor",
      link: "/monitor",
    },
    {
      name: "Camera",
      icon: "lni lni-camera-movie-1",
      link: "/camera",
    },
    {
      name: "Collection",
      icon: "lni lni-plus",
      link: "/collection",
    },
  ];
</script>

<div class="fixed left-0 z-150 w-30 h-full">
  <div
    class="flex flex-col justify-between items-center gap-10 h-full mx-2 py-10"
  >
    <div class="">
      <img
        class="w-13 h-13 object-cover rounded-lg"
        src="https://upload.wikimedia.org/wikipedia/commons/3/37/Netflix_smiley_face_avatar.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
        alt=""
      />
    </div>
    <div class="text-white flex flex-col gap-15">
      <i class="lni lni-search-1" />
      {#each PORTAL as item}
        <Navlink icon={item.icon} name={item.link} link={item.link} />
      {/each}
    </div>
    <div class=""></div>
  </div>
</div>
