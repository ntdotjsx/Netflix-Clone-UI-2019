<script lang="ts">
  import { page } from "$app/state";
  let { icon, name, link } = $props();
//   console.log(page.url.pathname === link);
</script>

<a href={link} aria-label={name} aria-current={page.url.pathname === link}>
  <i class={icon} />
</a>
